import {Suspense,useEffect,useMemo,useRef} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Environment,Lightformer,Stars,useGLTF} from '@react-three/drei'
import {CuboidCollider,Physics,useRapier,RigidBody,CapsuleCollider,type RapierCollider,type RapierRigidBody} from '@react-three/rapier'
import {InstancedMesh,Object3D,PointLight,Vector3,type Mesh} from 'three'
import {activatePanels,arrival} from '../animations/arrival'
import {touch,useNexus} from '../interactions/nexus'
import Hologram from '../holograms/Hologram'
const mobile=matchMedia('(pointer:coarse)').matches
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches

function Architecture(){return <primitive object={useGLTF('/models/cinematic-nexus.glb',false).scene}/>}
function Petals(){
 const ref=useRef<InstancedMesh>(null)
 const seed=useMemo(()=>Array.from({length:mobile?100:240},(_,i)=>[Math.sin(i*33.13)*17,(i*1.93)%9,(i*3.17)%25,i*.124]),[])
 const dummy=useMemo(()=>new Object3D(),[])
 useFrame(({clock})=>{
  const time=reduced?0:clock.elapsedTime
  if(!ref.current)return
  seed.forEach(([x,y,z,a],i)=>{
   dummy.position.set(x+Math.sin(time*.65+a)*.92,(y+90-time*(.38+i%4*.036))%9,z-4+Math.cos(a+time*.43))
   dummy.rotation.set(a+time*.8,a+time*.57,a)
   dummy.scale.set(.06,.033,.019)
   dummy.updateMatrix();ref.current!.setMatrixAt(i,dummy.matrix)
  })
  ref.current.instanceMatrix.needsUpdate=true
 })
 return <instancedMesh ref={ref} args={[undefined,undefined,seed.length]} frustumCulled={false}><sphereGeometry args={[1,5,3]}/><meshBasicMaterial color="#ef99b6"/></instancedMesh>
}
function Walk(){
 const {camera,gl}=useThree()
 const {world}=useRapier()
 const avatar=useRef<RapierRigidBody>(null)
 const collider=useRef<RapierCollider>(null)
 const control=useMemo(()=>world.createCharacterController(.03),[world])
 const keys=useRef(new Set<string>())
 const front=useMemo(()=>new Vector3(),[])
 const side=useMemo(()=>new Vector3(),[])
 const movement=useMemo(()=>new Vector3(),[])
 const stage=useNexus(s=>s.stage)
 useEffect(()=>()=>world.removeCharacterController(control),[world,control])
 useEffect(()=>{
  if(stage!=='hall')return
  const canvas=gl.domElement
  let pointer:{x:number,y:number}|null=null
  camera.rotation.reorder('YXZ')
  const down=(e:PointerEvent)=>{pointer={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)}
  const move=(e:PointerEvent)=>{
   if(!pointer)return
   camera.rotation.y-=(e.clientX-pointer.x)*.003
   camera.rotation.x=Math.max(-1.07,Math.min(1.07,camera.rotation.x-(e.clientY-pointer.y)*.003))
   pointer={x:e.clientX,y:e.clientY}
  }
  const up=()=>{pointer=null}
  const key=(e:KeyboardEvent)=>{
   if(e.target!==document.body&&e.target!==canvas)return
   const k=e.key.toLowerCase()
   if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k))return
   e.preventDefault();keys.current.add(k)
  }
  const release=(e:KeyboardEvent)=>keys.current.delete(e.key.toLowerCase())
  const clear=()=>keys.current.clear()
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move)
  canvas.addEventListener('lostpointercapture',up)
  window.addEventListener('keydown',key);window.addEventListener('keyup',release);window.addEventListener('blur',clear)
  return ()=>{canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('lostpointercapture',up);window.removeEventListener('keydown',key);window.removeEventListener('keyup',release);window.removeEventListener('blur',clear);clear()}
 },[stage,camera,gl])
 useFrame((_,dt)=>{
  if(stage!=='hall'||!avatar.current||!collider.current)return
  const held=keys.current
  const x=Number(held.has('d')||held.has('arrowright'))-Number(held.has('a')||held.has('arrowleft'))+touch.x
  const z=Number(held.has('w')||held.has('arrowup'))-Number(held.has('s')||held.has('arrowdown'))-touch.z
  if(Math.abs(x)+Math.abs(z)<.02)return
  camera.getWorldDirection(front);front.y=0;front.normalize()
  side.set(-front.z,0,front.x)
  movement.copy(front).multiplyScalar(z).addScaledVector(side,x).normalize().multiplyScalar(Math.min(dt,.085)*2.9)
  control.computeColliderMovement(collider.current,movement)
  const m=control.computedMovement();camera.position.x+=m.x;camera.position.z+=m.z
  avatar.current.setTranslation({x:camera.position.x,y:.84,z:camera.position.z},true)
 })
 return <><RigidBody ref={avatar} type="kinematicPosition" colliders={false} position={[0,.84,-4]}><CapsuleCollider ref={collider} args={[.55,.27]}/></RigidBody>
  {Array.from({length:44},(_,i)=>{
   const a=i*Math.PI/22
   return <CuboidCollider key={i} position={[10.0*Math.cos(a),1.6,-10-10*Math.sin(a)]} rotation={[0,a+Math.PI/2,0]} args={[.74,1.65,.12]}/>
  })}
  <CuboidCollider position={[0,.2,-10]} args={[1.22,.25,1.22]}/>
  {Array.from({length:24},(_,i)=>{
   const a=-1.11+i*.033
   return <CuboidCollider key={i} position={[8.75*Math.cos(a),.92,-10-8.75*Math.sin(a)]} rotation={[0,a+Math.PI/2,0]} args={[.27,.94,.87]}/>
  })}
 </>
}
function Journey(){
 const {camera}=useThree()
 const panels=useRef<Mesh[]>([])
 const light=useRef<PointLight>(null)
 const stage=useNexus(s=>s.stage)
 const door=useRef({value:0})
 const glow=useRef({value:0})
 useEffect(()=>{
  camera.lookAt(0,4,-2)
  useNexus.setState({ready:true})
  return ()=>useNexus.setState({ready:false})
 },[camera])
 useEffect(()=>{
  if(stage==='approach'){
   const t=arrival(camera,door.current,glow.current,()=>useNexus.setState({stage:'hall'}))
   return ()=>{t.kill()}
  }
  if(stage==='hall'){const t=activatePanels();return ()=>{t.kill()}}
 },[camera,stage])
 useFrame(({clock})=>{
  panels.current.forEach((mesh,i)=>{mesh.position.x=(i===0?-1:1)*(1.18+door.current.value)})
  if(light.current)light.current.intensity=29+glow.current.value*8+(reduced?0:Math.sin(clock.elapsedTime*1.5)*2)
 })
 return <>
  {[-1,1].map((sign,i)=><group key={sign}><mesh ref={m=>{if(m)panels.current[i]=m}} position={[sign*1.18,2.22,.36]}>
   <boxGeometry args={[2.35,4.44,.19]}/><meshStandardMaterial color="#121c36" metalness={.7} roughness={.28}/>
   <mesh position={[sign*.94,0,.107]}><boxGeometry args={[.045,4.32,.018]}/><meshBasicMaterial color="#85f5ff"/></mesh>
   <mesh position={[0,.8,.11]}><boxGeometry args={[2.20,.039,.016]}/><meshBasicMaterial color="#ffc987"/></mesh>
   <mesh position={[-sign*.73,-.4,.13]}><boxGeometry args={[.065,.71,.09]}/><meshStandardMaterial color="#d49b53" metalness={.77} roughness={.24}/></mesh>
  </mesh></group>)}
  <pointLight ref={light} position={[0,3,2]} color="#49d8ff" distance={13}/>
  <Physics gravity={[0,0,0]}><Walk/></Physics>
 </>
}
export default function Scene(){
 return <Canvas className="nexus-canvas" dpr={mobile?1:[1,1.45]} camera={{position:[12,8,31],fov:mobile?65:52,near:.08,far:125}} gl={{antialias:false}} onCreated={({gl,setDpr})=>{
  gl.domElement.tabIndex=0
  gl.domElement.setAttribute('aria-label','Walkable Nexus grand hall')
  const context=gl.getContext()
  const extension=context.getExtension('WEBGL_debug_renderer_info')
  if(extension&&/swiftshader|llvmpipe|software/i.test(context.getParameter(extension.UNMASKED_RENDERER_WEBGL)))setDpr(.82)
 }}>
  <color attach="background" args={['#10152e']}/><fog attach="fog" args={['#191c38',43,102]}/>
  <Stars radius={82} depth={12} count={mobile?350:950} factor={3} saturation={.35} fade/>
  <hemisphereLight args={['#92bbfb','#31223e',1.65]}/>
  <directionalLight position={[-12,13,9]} color="#a5bfff" intensity={2.1}/>
  <pointLight position={[-5,5,-10]} color="#43c9ff" intensity={60} distance={17}/>
  <pointLight position={[7,5,-14]} color="#ffb77e" intensity={75} distance={19}/>
  {!mobile&&<Environment resolution={64} frames={1}><Lightformer position={[1,8,0]} intensity={3} color="#a6caff" scale={[14,8,1]} target={[0,0,0]}/></Environment>}
  <Suspense fallback={null}><Architecture/><Journey/></Suspense>
  <Petals/><Hologram/>
 </Canvas>
}
