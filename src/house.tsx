import {Suspense,useRef,useState} from 'react'
import {useTexture} from '@react-three/drei'
import {BoxGeometry,CanvasTexture,Group,MeshStandardMaterial,SRGBColorSpace} from 'three'
import {useFrame,type ThreeEvent} from '@react-three/fiber'
import {CuboidCollider} from '@react-three/rapier'
import {layout,type RoomId} from './data/directory'
import {useHouse} from './state'
import {projects,certificates,interests} from './portfolio'
import gsap from 'gsap'

type V=[number,number,number]
const wood='#634331', stone='#aaa28e', dark='#20282a', brass='#c59c66'
const boxGeometry=new BoxGeometry()
const finishes=new Map<string,MeshStandardMaterial>()
export function Box({p,s,c,solid=false,metal=0,glow=false,onClick}:{p:V,s:V,c:string,solid?:boolean,metal?:number,glow?:boolean,onClick?:(e:ThreeEvent<MouseEvent>)=>void}){
 const key=[c,metal,glow].join(':')
 let finish=finishes.get(key)
 if(!finish){
  finish=new MeshStandardMaterial({color:c,metalness:metal,roughness:metal?.38:.75,emissive:glow?c:'#000',emissiveIntensity:glow?.65:0})
  finishes.set(key,finish)
 }
 return <><mesh position={p} scale={s} castShadow receiveShadow onClick={onClick} geometry={boxGeometry} material={finish} dispose={null}/>
 {solid&&<CuboidCollider position={p} args={[s[0]/2,s[1]/2,s[2]/2]}/>}</>
}
const signs=new Map<string,CanvasTexture>()
function texture(label:string){
 let t=signs.get(label)
 if(t)return t
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256
 const ctx=canvas.getContext('2d')!
 ctx.fillStyle='#182324';ctx.fillRect(0,0,1024,256)
 ctx.strokeStyle='#b89157';ctx.lineWidth=3;ctx.strokeRect(14,14,996,228)
 ctx.fillStyle='#f7e6c5';ctx.font='500 62px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,512,128,950)
 t=new CanvasTexture(canvas);t.colorSpace=SRGBColorSpace;signs.set(label,t);return t
}
export function Sign({p,label,width=2.4,onClick}:{p:V,label:string,width?:number,onClick?:()=>void}){
 return <mesh position={p} onClick={e=>{if(onClick){e.stopPropagation();onClick()}}} userData={{interact:onClick}}>
  <planeGeometry args={[width,width/4]}/><meshBasicMaterial map={texture(label)}/>
 </mesh>
}
function Door({p,side,label,entry=false,open,activate}:{p:V,side:number,label:string,entry?:boolean,open:boolean,activate:()=>void}){
 const hinge=useRef<Group>(null)
 const [hover,setHover]=useState(false)
 useFrame((_,dt)=>{if(hinge.current){const target=open?-1.48:0;hinge.current.rotation.y=matchMedia('(prefers-reduced-motion: reduce)').matches?target:gsap.utils.interpolate(hinge.current.rotation.y,target,1-Math.exp(-dt*6))}})
 return <group position={p} rotation-y={side*Math.PI/2}>
  <Box p={[-1.04,1.35,0]} s={[.13,2.7,.32]} c={brass}/><Box p={[1.04,1.35,0]} s={[.13,2.7,.32]} c={brass}/><Box p={[0,2.73,0]} s={[2.22,.14,.32]} c={brass}/>
  {!open&&<CuboidCollider position={[0,1.3,0]} args={[1,1.3,.12]}/>}
   <group position={[-.98,0,0]} ref={hinge} userData={{interact:activate}} onClick={e=>{e.stopPropagation();activate()}} onPointerOver={()=>setHover(true)} onPointerOut={()=>setHover(false)}>
   <Box p={[.98,1.3,0]} s={[1.96,2.6,.18]} c={hover?'#ac794c':wood}/>
   {Array.from({length:13},(_,i)=><Box key={i} p={[.12+i*.14,1.32,.102]} s={[.035,2.46,.022]} c={i%2?'#4b3227':'#825940'}/>)}
   <Box p={[1.75,1.15,.14]} s={[.09,.37,.09]} c={brass} metal={.7}/>
   {entry&&<Sign p={[.98,1.92,.13]} label="HARSHA VARDHAN" width={1.76}/>}
  </group>
  {!entry&&<Sign p={[0,3.06,.24]} label={label} width={2.8} onClick={activate}/>}
 </group>
}
function Window({x,z,width=3.3}:{x:number,z:number,width?:number}){
 return <group position={[x,1.72,z]}>
  <Box p={[0,0,0]} s={[width,2.34,.12]} c="#40555d" metal={.65}/>
  <Box p={[0,0,.07]} s={[width,.055,.12]} c={dark}/>
  {[-.5,-.167,.167,.5].map(n=><Box key={n} p={[n*width,0,.08]} s={[.055,2.37,.14]} c={dark}/>)}
  <Box p={[0,-1.19,.08]} s={[width+.15,.08,.5]} c={stone}/>
 </group>
}
function Planter({x,z}:{x:number,z:number}){
 return <group position={[x,0,z]}>
  <Box p={[0,.26,0]} s={[.78,.52,.78]} c={dark} solid/>
  {[0,1,2,3,4].map(i=><mesh key={i} position={[Math.sin(i*2.4)*.24,.72+i*.105,Math.cos(i*2.4)*.19]} castShadow><icosahedronGeometry args={[.34-i*.028,1]}/><meshStandardMaterial color={i%2?'#46593b':'#60704a'}/></mesh>)}
 </group>
}
function Furniture({x,z,desk=false}:{x:number,z:number,desk?:boolean}){
 return <group position={[x,0,z]}>{desk?<><Box p={[0,.72,0]} s={[2.5,.16,.82]} c={wood} solid/>{[-1,1].map(side=><Box key={side} p={[side*1.02,.33,0]} s={[.12,.66,.72]} c={dark} solid/>)}</>:
 <><Box p={[0,.3,0]} s={[2.8,.46,.95]} c="#897b64" solid/><Box p={[0,.66,-.41]} s={[2.8,.62,.23]} c="#9e8e72" solid/>
 {[-1,1].map(side=><Box key={side} p={[side*1.29,.54,0]} s={[.27,.44,.96]} c="#9e8e72" solid/>)}
 {[0,1,2].map(i=><Box key={i} p={[(i-1)*.78,.56,.03]} s={[.74,.14,.75]} c="#b2a487"/>)}</>}</group>
}

const read=(room:RoomId|'hub',item?:number)=>useHouse.setState({panel:{room,item}})
const displayNames=(room:RoomId)=>room==='projects'?projects.map(p=>p.title):room==='certificates'?certificates.map(c=>c.title):room==='gaming'?interests.map(g=>g.title):[]
function Room({room}:{room:typeof layout[number]}){
 const x=room.side*6.9,z=room.z
 const names=displayNames(room.id)
 return <group>
  <Box p={[x,.015,z]} s={[8.2,.025,6.7]} c={room.color}/>
  <Box p={[x,.04,z+.35]} s={[4.8,.04,3.3]} c="#4a4640"/>
  <Box p={[x,3.1,z]} s={[5,.04,.1]} c="#fff1ce" glow/>
  <Planter x={x+3.25} z={z+2.5}/>
  <Furniture x={x+(names.length?0:-1.7)} z={z+(names.length?-2.72:1.72)} desk={!!names.length||room.id!=='about'}/>
  {names.length?names.map((name,i)=>{
   const shelf=i%7,row=Math.floor(i/7), px=x+(shelf-3)*1.05
   const image=room.id==='projects'?projects[i].images[0]:room.id==='certificates'?certificates[i].image:undefined
   return <group key={name}>
    <Box p={[px,1.23+row*.64,z-3.12]} s={[.99,.57,.11]} c={dark}/>
    {image&&<Suspense fallback={null}><ExhibitImage p={[px,1.31+row*.64,z-3.053]} src={image} width={.9} height={.36} activate={()=>read(room.id,i)}/></Suspense>}
    <Sign p={[px,1.04+row*.64,z-3.048]} label={name} width={.94} onClick={()=>read(room.id,i)}/>
   </group>
  }):<><Box p={[x,1.81,z-3.1]} s={[5.1,1.57,.12]} c={dark}/><Sign p={[x,1.81,z-3.02]} label={room.label} width={4.9} onClick={()=>read(room.id)}/></>}
  <Sign p={[x,2.74,z-3.04]} label={room.name} width={2.9} onClick={()=>read(room.id)}/>
  {room.id==='about'&&<Suspense fallback={null}><ExhibitImage p={[x-3.1,1.65,z-3.04]} width={1.15} height={1.65} src="/assets/profile/harsha.jpg" activate={()=>read(room.id)}/></Suspense>}
 </group>
}

function ExhibitImage({p,src,width,height,activate}:{p:V,src:string,width:number,height:number,activate:()=>void}){
 const image=useTexture(src)
 image.colorSpace=SRGBColorSpace
 const {width:pixelWidth,height:pixelHeight}=image.image as HTMLImageElement
 const aspect=pixelWidth/pixelHeight
 return <mesh position={p} userData={{interact:activate}} onClick={e=>{e.stopPropagation();activate()}}>
  <planeGeometry args={[Math.min(width,height*aspect),Math.min(height,width/aspect)]}/>
  <meshBasicMaterial map={image}/>
 </mesh>
}

export function House({walk,openDoor,toggle}:{walk:(x:number,z:number)=>void,openDoor:string|null,toggle:(id:string)=>void}){
 const inside=useHouse(s=>s.inside)
 const location=useHouse(s=>s.location)
 const active=layout.find(room=>room.name===location||room.id===openDoor)
 return <>
  <Box p={[0,-.28,1]} s={[74,.5,82]} c="#3e4936"/>
  <mesh rotation-x={-Math.PI/2} position={[0,-.006,7]} onClick={e=>{e.stopPropagation();walk(e.point.x,e.point.z)}} receiveShadow><planeGeometry args={[5,15]}/><meshStandardMaterial color="#a89e88"/></mesh>
  <mesh rotation-x={-Math.PI/2} position={[0,.006,-15]} receiveShadow onClick={e=>walk(e.point.x,e.point.z)}><planeGeometry args={[22,32]}/><meshStandardMaterial color="#817563"/></mesh>
  {[1,2,3,4,5,6,7].map(i=><Box key={i} p={[0,.006,i*1.7]} s={[4.92,.011,.021]} c="#655c4b"/>)}
  {[-1,1].map(side=><group key={side}>
   <Box p={[side*6.04,1.75,.02]} s={[9.9,3.5,.4]} c={stone} solid/>
   <Box p={[side*10.96,1.65,-15.5]} s={[.25,3.3,31]} c={stone} solid/>
   <Window x={side*5.45} z={.25} width={6.1}/>
   <Box p={[side*7.6,.22,2.44]} s={[7,.44,1.3]} c="#494741"/>
   {[2.4,3.9,6.8,9.1].map((z,i)=><Planter key={z} x={side*(z<7?4.5+i*.73:3.03)} z={z}/>)}
   {[2.8,6.4,10.2].map(z=><group key={z}><Box p={[side*2.76,.38,z]} s={[.14,.75,.14]} c={dark}/><Box p={[side*2.76,.73,z]} s={[.17,.09,.17]} c="#ffe0a1" glow/></group>)}
   <Box p={[side*6.8,3.65,.32]} s={[9.5,.35,1.5]} c="#e0d9c7"/>
   {Array.from({length:14},(_,i)=><Box key={i} p={[side*(4.77+i*.42),1.71,.56]} s={[.09,2.45,.17]} c={wood}/>)}
  </group>)}
  <Box p={[0,3.5,-15.5]} s={[23,.4,32]} c="#dfd6c2"/>
  <Box p={[-3.6,4.69,-2.45]} s={[12.8,2.65,5.15]} c="#b9ad97"/>
  <Box p={[-3.8,6.08,-2.3]} s={[13.9,.28,5.9]} c="#e3d9c5"/>
  <group position={[0,3,0]}><Window x={-6.2} z={.17} width={4.8}/><Window x={-.98} z={.17} width={4.15}/></group>
  <Box p={[0,3.37,1.42]} s={[5.5,.29,2.95]} c="#ddd0b7"/>
  <Box p={[0,3.19,2.56]} s={[4.9,.035,.08]} c="#ffe3ac" glow/>
  <Box p={[0,2.97,0]} s={[2.22,.43,.4]} c={stone}/>
  <Box p={[0,1.65,-31]} s={[22,3.3,.3]} c={stone} solid/>
  <Door p={[0,0,.21]} side={0} label="Entrance" entry open={inside} activate={()=>inside?useHouse.getState().navigate('outside'):useHouse.getState().enter()}/>
  <group rotation-y={Math.PI/2} position={[-3.6,0,-1.8]}><Furniture x={0} z={0}/></group>
  <Box p={[-2.32,.36,-1.66]} s={[.54,.14,1.5]} c={wood} solid/>
  <Box p={[-3.14,.018,-1.7]} s={[3.2,.019,2.9]} c="#777763"/>
  <Box p={[3.5,1.6,-3.3]} s={[3.2,1.25,.17]} c={dark}/>
  <Sign p={[3.5,1.62,-3.206]} label="Welcome to HarshaVerse" width={3.06} onClick={()=>read('hub')}/>
  <Sign p={[0,2.69,-4.5]} label="Room Directory" width={1.85} onClick={()=>read('hub')}/>
  <Planter x={5.5} z={-2.74}/><Planter x={-7.1} z={-2.74}/>
  {[-1,1].map(side=><group key={side}>
   <Box p={[side*11.0,.10,1.6]} s={[.3,.2,3.4]} c={stone}/>
   {[0,1,2,3,4].map(i=><Box key={i} p={[side*6.85,1.65,-3.5-i*7]} s={[8.3,3.3,.18]} c="#bfb39c" solid/>)}
   {Array.from({length:5},(_,i)=><Box key={i} p={[side*2.7,1.65,-3.5-i*7-(i===0?1.25:0)]} s={[.2,3.3,i===0?2.5:5]} c="#bfb39c" solid/>)}
  </group>)}
  {layout.map(room=><group key={room.id}>
   <Door p={[room.side*2.7,0,room.z]} side={-room.side} label={room.name} open={openDoor===room.id} activate={()=>toggle(room.id)}/>
   <Box p={[room.side*2.7,3.06,room.z]} s={[.2,.52,2.05]} c={stone}/>
   {(room.id===active?.id||room.name===location)&&<Room room={room}/>}
  </group>)}
  <Box p={[2.7,1.65,-28]} s={[.22,3.3,2]} c={stone} solid/>
  {[0,1,2,3].map(i=><Box key={i} p={[0,3.25,-5-i*7]} s={[3.8,.04,.065]} c="#ffe9b8" glow/>)}
 </>
}
