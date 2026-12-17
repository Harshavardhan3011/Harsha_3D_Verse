import {useEffect,useRef,useState} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Environment,Lightformer,Loader,Sky} from '@react-three/drei'
import {Physics,RigidBody,CapsuleCollider,useRapier,type RapierRigidBody,type RapierCollider} from '@react-three/rapier'
import {Euler,Raycaster,Vector2,Vector3} from 'three'
import {layout} from './data/directory'
import {useHouse,touch} from './state'
import {House} from './house'

type Point={x:number,z:number}
const spawn={x:.4,z:15.5}
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const keysForWalk=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright']

function Mansion(){
 const body=useRef<RapierRigidBody>(null)
 const collider=useRef<RapierCollider>(null)
 const {world}=useRapier()
 const {camera,gl,scene,invalidate}=useThree()
 const controller=useRef<ReturnType<typeof world.createCharacterController>|null>(null)
 const [door,setDoor]=useState<string|null>(null)
 const doorRef=useRef<string|null>(null)
 const position=useRef<Point>({...spawn})
 const route=useRef<Point[]>([])
 const view=useRef({yaw:.023,pitch:.005})
 const restingYaw=useRef<number|null>(null)
 const input=useRef(new Set<string>())
 const velocity=useRef(new Vector2())
 const entered=useRef(false)
 const ray=useRef(new Raycaster())
 const angles=useRef(new Euler(0,0,0,'YXZ'))

 useEffect(()=>{
  const control=world.createCharacterController(.026)
  controller.current=control
  touch.onChange=invalidate
  useHouse.setState({ready:true})
  return ()=>{world.removeCharacterController(control);controller.current=null;touch.onChange=undefined;useHouse.setState({ready:false})}
 },[world,invalidate])

 function toggle(id:string){
  const r=layout.find(room=>room.id===id)
  if(!r)return
  const p=position.current
  if(doorRef.current===id&&Math.abs(p.x-r.side*2.7)<.65&&Math.abs(p.z-r.z)<1.35)return
  doorRef.current=doorRef.current===id?null:id
  setDoor(doorRef.current)
 }

 useEffect(()=>{
  const canvas=gl.domElement
  function keydown(e:KeyboardEvent){
   if(useHouse.getState().panel||e.altKey||e.ctrlKey||e.metaKey||!(e.target===document.body||e.target===canvas))return
   const key=e.key.toLowerCase()
   if(keysForWalk.includes(key)){e.preventDefault();input.current.add(key);route.current=[];restingYaw.current=null;invalidate()}
   if(e.repeat)return
   if(key==='e'){
    ray.current.setFromCamera(new Vector2(),camera)
    for(const hit of ray.current.intersectObjects(scene.children,true)){
     if(hit.distance>5)break
     let obj:typeof hit.object|null=hit.object
     while(obj){if(obj.userData.interact){obj.userData.interact();return}obj=obj.parent}
     if(hit.object.type==='Mesh')break
    }
    if(useHouse.getState().location==='Living Room')useHouse.setState({panel:{room:'hub'}})
   }
   if(key==='p'&&useHouse.getState().inside)canvas.requestPointerLock?.()
  }
  const keyup=(e:KeyboardEvent)=>input.current.delete(e.key.toLowerCase())
  const blur=()=>input.current.clear()
  let pointer:{x:number,y:number,id:number}|null=null
  let drag=0
  const down=(e:PointerEvent)=>{if(e.button!==0)return;pointer={x:e.clientX,y:e.clientY,id:e.pointerId};drag=0}
  const move=(e:PointerEvent)=>{
   const locked=document.pointerLockElement===canvas
   if(!locked&&pointer?.id!==e.pointerId)return
   const x=locked?e.movementX:e.clientX-pointer!.x
   const y=locked?e.movementY:e.clientY-pointer!.y
   if(pointer){pointer.x=e.clientX;pointer.y=e.clientY}
   drag+=Math.abs(x)+Math.abs(y)
   if(!useHouse.getState().inside)return
   route.current=[]
   restingYaw.current=null
   const sensitivity=useHouse.getState().sensitivity*.003
   view.current.yaw-=x*sensitivity
   view.current.pitch=Math.max(-1.2,Math.min(1.2,view.current.pitch-y*sensitivity))
   invalidate()
  }
  const up=()=>{pointer=null}
  const lock=()=>useHouse.setState({locked:document.pointerLockElement===canvas})
  const click=(e:MouseEvent)=>{if(drag>7){e.stopImmediatePropagation();drag=0}}
  window.addEventListener('keydown',keydown)
  window.addEventListener('keyup',keyup)
  window.addEventListener('blur',blur)
  canvas.addEventListener('pointerdown',down)
  window.addEventListener('pointermove',move)
  window.addEventListener('pointerup',up)
  window.addEventListener('pointercancel',up)
  canvas.addEventListener('click',click,true)
  document.addEventListener('pointerlockchange',lock)
  return ()=>{
   window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);window.removeEventListener('blur',blur)
   canvas.removeEventListener('pointerdown',down);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)
   canvas.removeEventListener('click',click,true);document.removeEventListener('pointerlockchange',lock)
  }
 },[camera,gl,scene,invalidate])

 useEffect(()=>{
 const applyRoute=(next:ReturnType<typeof useHouse.getState>,prev:ReturnType<typeof useHouse.getState>)=>{
  if(next.sequence===prev.sequence)return
  invalidate()
  const p=position.current
  const old=layout.find(r=>Math.abs(p.x)>2.65&&r.side*p.x>0&&Math.abs(r.z-p.z)<3.5)
  const dest=layout.find(r=>r.id===next.target)
  if(next.target==='outside'){
   route.current=[]
   restingYaw.current=null
   position.current={...spawn}
   body.current?.setTranslation({x:spawn.x,y:.84,z:spawn.z},true)
   view.current={yaw:.023,pitch:.005}
   entered.current=false
   return
  }
  if(!entered.current){entered.current=true;position.current={...spawn}}
  const way:Point[]=[]
  if(old)way.push({x:p.x,z:old.z},{x:0,z:old.z})
  if(p.z>0)way.push({x:0,z:2},{x:0,z:-1.05})
  if(dest)way.push({x:0,z:dest.z},{x:dest.side*4.4,z:dest.z})
  else way.push({x:0,z:-1.05})
  const finalYaw=dest?-dest.side*.64:-.85
  if(motion()){
   const end=way.at(-1)!
   position.current=end
   body.current?.setTranslation({...end,y:.84},true)
   setDoor(dest?.id??null);doorRef.current=dest?.id??null
   useHouse.setState({location:dest?.name??'Living Room'})
   route.current=[]
   view.current={yaw:finalYaw,pitch:0}
   restingYaw.current=null
  }else{
   route.current=way
   restingYaw.current=finalYaw
  }
 }
 const current=useHouse.getState()
 if(current.inside)applyRoute(current,{...current,sequence:-1})
 return useHouse.subscribe(applyRoute)
 },[invalidate])

 useFrame((_,dt)=>{
  const player=body.current, shape=collider.current, control=controller.current
  if(!player||!shape||!control)return
  const state=useHouse.getState()
  const pos=position.current
  const step=Math.min(dt,.12)
  const k=input.current
  const x=Number(k.has('d')||k.has('arrowright'))-Number(k.has('a')||k.has('arrowleft'))+touch.x
  const z=Number(k.has('s')||k.has('arrowdown'))-Number(k.has('w')||k.has('arrowup'))+touch.z
  let dx=0,dz=0,guided=false
  if(state.inside&&!state.panel){
   if(Math.abs(x)+Math.abs(z)>.05){
    const yaw=view.current.yaw
    dx=x*Math.cos(yaw)+z*Math.sin(yaw);dz=z*Math.cos(yaw)-x*Math.sin(yaw)
    route.current=[]
    restingYaw.current=null
   }else if(route.current.length){
    guided=true
    const target=route.current[0]
    dx=target.x-pos.x;dz=target.z-pos.z
    const near=layout.find(r=>Math.abs(r.z-target.z)<.2&&Math.abs(r.z-pos.z)<1.2&&(Math.abs(target.x)>3||Math.abs(pos.x)>3)&&r.side*(target.x||pos.x)>0)
    if(near&&doorRef.current!==near.id){doorRef.current=near.id;setDoor(near.id)}
    if(Math.hypot(dx,dz)<.16){
     route.current.shift();dx=0;dz=0
    }else{
     const wanted=Math.atan2(-dx,-dz)
     view.current.yaw+=Math.atan2(Math.sin(wanted-view.current.yaw),Math.cos(wanted-view.current.yaw))*Math.min(1,step*5)
     view.current.pitch*=1-step*3
    }
   }else if(restingYaw.current!==null){
    const delta=restingYaw.current-view.current.yaw
    const turn=Math.atan2(Math.sin(delta),Math.cos(delta))
    view.current.yaw+=turn*Math.min(1,step*4)
    if(Math.abs(turn)<.015)restingYaw.current=null
   }
  }
  const length=Math.hypot(dx,dz)
  if(guided){
   // Shape casting checks the full step, even when rendering falls behind.
   const speed=pos.z>2?4.7:3.5
   const distance=Math.min(length,speed*Math.min(dt,.5))
   velocity.current.set(0,0)
   const factor=length?distance/length:0
   control.computeColliderMovement(shape,{x:dx*factor,y:0,z:dz*factor})
  }else{
   const smooth=1-Math.exp(-step*13)
   velocity.current.lerp(new Vector2(length?dx/length*2.75:0,length?dz/length*2.75:0),smooth)
   control.computeColliderMovement(shape,{x:velocity.current.x*step,y:0,z:velocity.current.y*step})
  }
  const move=control.computedMovement()
  pos.x+=move.x;pos.z+=move.z
  if(Math.abs(move.x)+Math.abs(move.z)>1e-6){
   if(player.isSleeping())player.wakeUp()
   player.setNextKinematicTranslation({x:pos.x,y:.84,z:pos.z})
  }else if(!player.isSleeping())player.sleep()
  camera.position.set(pos.x,1.64,pos.z)
  angles.current.set(view.current.pitch,view.current.yaw,0)
  camera.quaternion.setFromEuler(angles.current)
  const inRoom=layout.find(r=>r.side*pos.x>2.9&&Math.abs(r.z-pos.z)<3.45)
  const location=pos.z>0?'Arrival courtyard':inRoom?.name??(pos.z>-4?'Living Room':'Main corridor')
  if(location!==state.location)useHouse.setState({location})
  if(route.current.length||restingYaw.current!==null||Math.abs(dx)+Math.abs(dz)>.01||velocity.current.lengthSq()>.0001)invalidate()
 })
 const walk=(x:number,z:number)=>{
  if(!useHouse.getState().inside||z>1)return
  const p=position.current
  const current=layout.find(r=>r.side*p.x>2.9&&Math.abs(r.z-p.z)<3.45)
  const target=layout.find(r=>r.side*x>2.9&&Math.abs(r.z-z)<3.45)
  if(target&&target.id!==current?.id){useHouse.getState().navigate(target.id);return}
  route.current=current&&!target?[{x:p.x,z:current.z},{x:0,z:current.z},{x,z}]:[{x,z}]
  invalidate()
 }
 return <><RigidBody ref={body} type="kinematicPosition" colliders={false} position={[spawn.x,.84,spawn.z]}><CapsuleCollider ref={collider} args={[.55,.27]}/></RigidBody><House walk={walk} openDoor={door} toggle={toggle}/></>
}

export default function World(){
 const quality=useHouse(s=>s.quality)
 const canvasRef=useRef<HTMLCanvasElement|null>(null)
 const [lost,setLost]=useState(false)
 useEffect(()=>{
  const canvas=canvasRef.current
  const loss=(e:Event)=>{e.preventDefault();setLost(true)}
  const recovery=()=>setLost(false)
  canvas?.addEventListener('webglcontextlost',loss)
  canvas?.addEventListener('webglcontextrestored',recovery)
  return ()=>{canvas?.removeEventListener('webglcontextlost',loss);canvas?.removeEventListener('webglcontextrestored',recovery)}
 },[])
 if(lost)throw new Error('WebGL context lost')
 const high=quality==='High'||quality==='Ultra'
 const pixels=quality==='Ultra'?2:high?1.55:quality==='Medium'?1.22:1
 return <><Canvas className="world" frameloop="demand" dpr={[1,pixels]} shadows={high} camera={{fov:matchMedia('(pointer:coarse)').matches?71:61,near:.06,far:120,position:[spawn.x,1.64,spawn.z]}} onCreated={({gl})=>{
  canvasRef.current=gl.domElement
  gl.toneMappingExposure=1.06
  const context=gl.getContext()
  const debug=context.getExtension('WEBGL_debug_renderer_info')
  if(debug&&quality==='Medium'&&/swiftshader|llvmpipe|software/i.test(context.getParameter(debug.UNMASKED_RENDERER_WEBGL))){
   useHouse.setState({quality:'Low'})
  }
 }}>
  <color attach="background" args={['#77869c']}/><fog attach="fog" args={['#788498',35,90]}/>
  <Sky sunPosition={[-14,2,-10]} turbidity={3.8} rayleigh={2.2}/>
  <Environment resolution={high?128:64} frames={1} environmentIntensity={.67}>
   <Lightformer form="rect" intensity={1.65} color="#b6d3ff" position={[-5,5,8]} scale={[9,5,1]} target={[0,0,0]}/>
   <Lightformer form="rect" intensity={2.3} color="#ffd2a1" position={[7,4,-3]} scale={[5,3,1]} target={[0,0,0]}/>
  </Environment>
  <hemisphereLight args={['#b9cdf4','#706456',1.13]}/>
  <directionalLight position={[-12,10,10]} color="#d0d9f3" intensity={1.26} castShadow shadow-mapSize-width={high?2048:1024} shadow-mapSize-height={high?2048:1024} shadow-camera-left={-17} shadow-camera-right={17} shadow-camera-top={17} shadow-camera-bottom={-17} shadow-normalBias={.033}/>
  <pointLight position={[-4.4,2.75,-1.55]} args={['#ffd7ae',25,11,2]}/>
  <pointLight position={[4.55,2.77,-1.83]} args={['#ffd4a2',26,10,2]}/>
  {[0,1,2,3].map(i=><pointLight key={i} position={[0,2.79,-6-i*7]} args={['#ffd5a0',13,7.3,2]}/>)}
  <Physics gravity={[0,0,0]}><Mansion/></Physics>
 </Canvas><Loader/></>
}
