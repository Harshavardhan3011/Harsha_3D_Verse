import {Suspense,useEffect,useRef,useState} from 'react'
import {useTexture} from '@react-three/drei'
import {BoxGeometry,CanvasTexture,Group,MeshStandardMaterial,SRGBColorSpace} from 'three'
import {useFrame,type ThreeEvent} from '@react-three/fiber'
import {CuboidCollider} from '@react-three/rapier'
import {layout} from './data/directory'
import {useHouse} from './state'
import {finish as surfaceFinish,type Surface} from './finishes'
import {Cushion,Furnishing,Pendant} from './furnishings'
import {Armchair,SignatureRoom} from './interiors'
import {Facade,Gardens} from './architecture'
import gsap from 'gsap'
import {playDoorSound} from './house-audio'

type V=[number,number,number]
const wood='#634331', stone='#b9a78f', dark='#20282a', brass='#c59c66'
const boxGeometry=new BoxGeometry()
const texturedBoxes=new Map<string,BoxGeometry>()
function texturedBox(size:V){
 const key=size.join(',')
 const cached=texturedBoxes.get(key)
 if(cached)return cached
 const geometry=new BoxGeometry()
 const uv=geometry.attributes.uv
 for(let i=0;i<uv.count;i++){
  const face=Math.floor(i/4)
  const width=face<2?size[2]:size[0]
  const height=face===2||face===3?size[2]:size[1]
  uv.setXY(i,uv.getX(i)*Math.max(.22,width*.72),uv.getY(i)*Math.max(.22,height*.72))
 }
 texturedBoxes.set(key,geometry)
 return geometry
}
const finishes=new Map<string,MeshStandardMaterial>()
export function Box({p,s,c,solid=false,metal=0,glow=false,onClick,surface,visible=true}:{p:V,s:V,c:string,solid?:boolean,metal?:number,glow?:boolean,surface?:Surface,visible?:boolean,onClick?:(e:ThreeEvent<MouseEvent>)=>void}){
 const key=[c,metal,glow].join(':')
 let finish=finishes.get(key)
 if(!finish){
  finish=new MeshStandardMaterial({color:c,metalness:metal,roughness:metal?.38:.75,emissive:glow?c:'#000',emissiveIntensity:glow?.65:0})
  finishes.set(key,finish)
 }
 return <>{visible&&<mesh position={p} scale={s} castShadow receiveShadow onClick={onClick} geometry={surface?texturedBox(s):boxGeometry} material={surface?surfaceFinish(surface,c):finish} dispose={null}/>}
 {solid&&<CuboidCollider position={p} args={[s[0]/2,s[1]/2,s[2]/2]}/>}</>
}
const signs=new Map<string,CanvasTexture>()
function texture(label:string,ratio:number){
 const key=label+':'+ratio
 let t=signs.get(key)
 if(t)return t
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=Math.max(32,Math.round(1024/ratio))
 const ctx=canvas.getContext('2d')!
 const h=canvas.height
 ctx.fillStyle='#182121';ctx.fillRect(0,0,1024,h)
 ctx.strokeStyle='#ac8659';ctx.lineWidth=2;ctx.strokeRect(7,5,1010,h-10)
 ctx.fillStyle='#f7e6c5';ctx.font='500 '+Math.round(h*.51)+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,512,h*.52,980)
 t=new CanvasTexture(canvas);t.colorSpace=SRGBColorSpace;signs.set(key,t);return t
}
export function Sign({p,label,width=2.4,height=width/4,onClick,onInteract}:{p:V,label:string,width?:number,height?:number,onClick?:()=>void,onInteract?:()=>void}){
 return <mesh position={p} onClick={e=>{if(onClick){e.stopPropagation();onClick()}}} userData={{interact:onInteract??onClick}}>
  <planeGeometry args={[width,height]}/><meshBasicMaterial map={texture(label,width/height)}/>
 </mesh>
}
function Door({p,side,label,entry=false,open,activate}:{p:V,side:number,label:string,entry?:boolean,open:boolean,activate:()=>void}){
 const hinge=useRef<Group>(null)
 const previous=useRef(open)
 const [hover,setHover]=useState(false)
 useEffect(()=>{
  if(previous.current!==open)playDoorSound(open)
  previous.current=open
 },[open])
 useFrame(({invalidate},dt)=>{
  if(!hinge.current)return
  const target=open?-1.48:0
  const rotation=hinge.current.rotation.y
  if(Math.abs(target-rotation)<.003||matchMedia('(prefers-reduced-motion: reduce)').matches){
   hinge.current.rotation.y=target
  }else{
   hinge.current.rotation.y=gsap.utils.interpolate(rotation,target,1-Math.exp(-Math.min(dt,.085)*6))
   invalidate()
  }
 })
 return <group position={p} rotation-y={side*Math.PI/2}>
  <Box p={[-1.04,1.35,0]} s={[.13,2.7,.32]} c={brass}/><Box p={[1.04,1.35,0]} s={[.13,2.7,.32]} c={brass}/><Box p={[0,2.73,0]} s={[2.22,.14,.32]} c={brass}/>
  {!open&&<CuboidCollider position={[0,1.3,0]} args={[1,1.3,.12]}/>}
   <group position={[-.98,0,0]} ref={hinge} userData={{interact:activate}} onClick={e=>{e.stopPropagation();activate()}} onPointerOver={()=>setHover(true)} onPointerOut={()=>setHover(false)}>
   <Box p={[.98,1.3,0]} s={[1.96,2.6,.18]} c={hover?'#ad744b':'#896040'} surface="walnut"/>
   {[-1,1].map(side=><Box key={side} p={[.98+side*.475,1.31,.103]} s={[.91,2.43,.035]} c={hover?"#976844":"#7b5134"} surface="walnut"/>)}
   <Box p={[1.75,1.15,.14]} s={[.053,entry?.72:.23,.092]} c={brass} surface="brass"/>
   {entry&&<Sign p={[.98,1.92,.13]} label="HARSHA VARDHAN" width={1.76} height={.23}/>}
  </group>
  {!entry&&<Sign p={[0,3.06,.24]} label={label} width={2.22} height={.24} onClick={activate}/>}
 </group>
}
export function ExhibitImage({p,src,width,height,activate}:{p:V,src:string,width:number,height:number,activate:()=>void}){
 const image=useTexture(src)
 image.colorSpace=SRGBColorSpace
 const {width:pixelWidth,height:pixelHeight}=image.image as HTMLImageElement
 const aspect=pixelWidth/pixelHeight
 return <mesh position={p} userData={{interact:activate}} onClick={e=>{e.stopPropagation();activate()}}>
  <planeGeometry args={[Math.min(width,height*aspect),Math.min(height,width/aspect)]}/>
  <meshBasicMaterial map={image}/>
 </mesh>
}


function Plant({p,height=1.25}:{p:V,height?:number}){
 return <Suspense fallback={null}><Furnishing asset="potted_plant_01" p={p} size={[height*.63,height,height*.61]}/></Suspense>
}

function Television(){
 const activate=()=>useHouse.setState({panel:{room:'hub'}})
 return <group position={[3.63,1.67,-3.232]} userData={{interact:activate}}>
  <Box p={[0,0,-.046]} s={[3.48,1.93,.17]} c="#17191a"/>
  <Box p={[0,0,.05]} s={[3.38,1.83,.019]} c="#172222"/>
  <Sign p={[0,.57,.066]} label="Room directory" width={3.25} height={.36} onClick={activate}/>
  {layout.map((room,i)=><Sign key={room.id} p={[(i%2-.5)*1.59,.23-Math.floor(i/2)*.215,.067]} label={room.name} width={1.54} height={.206} onInteract={activate} onClick={()=>useHouse.getState().navigate(room.id)}/>)}
  <Sign p={[0,-.72,.067]} label="Walk · WASD   |   Look · Drag   |   Interact · E" width={3.19} height={.15} onClick={activate}/>
 </group>
}

export function House({walk,openDoor,toggle}:{walk:(x:number,z:number)=>void,openDoor:string|null,toggle:(id:string)=>void}){
 const inside=useHouse(s=>s.inside)
 const location=useHouse(s=>s.location)
 const follow=(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();walk(e.point.x,e.point.z)}
 return <>
  {(location==='Arrival courtyard'||location==='Living Room')&&<Gardens/>}
  {Array.from({length:10},(_,row)=>[-1,0,1].map(col=><Box key={row+','+col} p={[col*1.50,.003,1.45+row*1.38]} s={[1.487,.035,1.365]} c={(row+col)%3===0?'#baab94':'#cab79d'} surface="stone" onClick={follow}/>))}
  <Box p={[0,.006,-15]} s={[22,.01,32]} c="#c4ab90" surface="marble" onClick={follow}/>
  {[-2.25,2.25].map(x=><Box key={x} p={[x,.016,-16.5]} s={[.085,.009,28.1]} c="#5a4435" surface="walnut" onClick={follow}/>)}
  <Facade/>
  <Box p={[0,3.49,-15.5]} s={[23,.4,32]} c="#d7c8ae" surface="stone"/>
  <Box p={[0,1.65,-31]} s={[22,3.3,.3]} c={stone} surface="stone" solid/>
  <Door p={[0,0,.21]} side={0} label="Entrance" entry open={inside} activate={()=>inside?useHouse.getState().navigate('outside'):useHouse.getState().enter()}/>
  <Box p={[-4.59,.023,-1.65]} s={[5.8,.024,3.03]} c="#a7937c" surface="linen" onClick={follow}/>
  <Suspense fallback={<Cushion p={[-5.95,.42,-1.74]} s={[.95,.71,2.65]} color="#c7b396"/>}>
   <Furnishing asset="sofa_03" p={[-5.95,0,-1.74]} size={[2.83,.85,.98]} rotation={Math.PI/2}/>
  </Suspense>
  <Box p={[-5.95,.365,-1.74]} s={[.98,.73,2.81]} c="#c7b396" solid visible={false}/>
  <Armchair p={[-2.44,0,-2.66]} rotation={-1.06}/>
  <Suspense fallback={null}><Furnishing asset="modern_coffee_table_02" p={[-4.33,0,-1.52]} size={[1.22,.48,.84]}/></Suspense>
  <Box p={[-4.33,.23,-1.52]} s={[1.18,.47,.83]} c={wood} solid visible={false}/>
  <Pendant p={[-4.3,2.66,-1.53]} r={.96}/><Pendant p={[-4.3,2.4,-1.53]} r={.63}/>
  <Box p={[3.65,1.73,-3.29]} s={[4.65,3.14,.16]} c="#ac957c" surface="marble"/>
  <Box p={[3.65,.37,-3.07]} s={[4.64,.52,.56]} c="#80583e" surface="walnut" solid/>
  <Box p={[3.65,.096,-2.792]} s={[4.45,.025,.032]} c="#efba84" glow/>
  <Television/>
  <Plant p={[6.22,0,-2.86]} height={1.54}/><Plant p={[-7.6,0,-2.46]} height={1.43}/>
  <Sign p={[0,2.69,-4.5]} label="Room Directory" width={1.65} height={.24} onClick={()=>useHouse.setState({panel:{room:'hub'}})}/>
  {[-1,1].map(side=><group key={side}>
   <Box p={[side*10.96,1.65,-15.5]} s={[.25,3.3,31]} c={stone} surface="stone" solid/>
   {[0,1,2,3,4].map(i=><Box key={i} p={[side*6.85,1.65,-3.5-i*7]} s={[8.3,3.3,.18]} c="#bbaa91" surface="stone" solid/>)}
   {Array.from({length:5},(_,i)=>{
    const z=-3.5-i*7-(i===0?1.25:0),length=i===0?2.5:5
    return <group key={i}>
     <Box p={[side*2.7,1.65,z]} s={[.2,3.3,length]} c="#c0ab90" surface="stone" solid/>
     <Box p={[side*2.581,.089,z]} s={[.053,.18,length]} c="#74503a" surface="walnut"/>
     <Box p={[side*2.57,2.72,z+.17]} s={[.095,.43,.095]} c={brass} surface="brass"/>
     <Box p={[side*2.52,2.72,z+.17]} s={[.017,.35,.067]} c="#ffd19c" glow/>
    </group>
   })}
  </group>)}
  {layout.map(room=><group key={room.id}>
   <Door p={[room.side*2.7,0,room.z]} side={-room.side} label={room.name} open={openDoor===room.id} activate={()=>toggle(room.id)}/>
   <Box p={[room.side*2.7,3.06,room.z]} s={[.2,.52,2.05]} c={stone} surface="stone"/>
   {(room.id===openDoor||room.name===location)&&<SignatureRoom room={room}/>}
  </group>)}
  <Box p={[2.7,1.65,-28]} s={[.22,3.3,2]} c={stone} surface="stone" solid/>
  {[0,1,2,3].map(i=><group key={i} position={[0,3.24,-5.5-i*7]}>
   <Box p={[0,-.01,0]} s={[4.55,.06,5.93]} c="#d7c4a5" surface="stone"/>
   {[-1,1].map(side=><group key={side}><Box p={[side*2.28,-.046,0]} s={[.042,.017,6.02]} c="#ffd097" glow/><Box p={[0,-.046,side*3]} s={[4.57,.017,.042]} c="#ffd097" glow/></group>)}
  </group>)}
 </>
}
