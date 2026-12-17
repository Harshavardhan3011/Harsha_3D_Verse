import {Html,Line} from '@react-three/drei'
import {useFrame} from '@react-three/fiber'
import {useEffect,useMemo,useRef,useState} from 'react'
import gsap from 'gsap'
import {Group,Vector3} from 'three'
import {doorway,portals,useNexus} from '../interactions/nexus'

export default function Hologram(){
 const {stage,selection,reveal}=useNexus()
 const core=useRef<Group>(null)
 const [visited,setVisited]=useState(0)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const path=useMemo(()=>{
  if(selection===null)return []
  const [x,z]=doorway(selection,8.72)
  return Array.from({length:26},(_,i)=>new Vector3(x*i/25,.067,-10+(z+10)*i/25))
 },[selection])
 useEffect(()=>{
  setVisited(still?26:1)
  if(selection===null||still)return
  const progress={points:1}
  const tween=gsap.to(progress,{points:26,duration:.72,onUpdate:()=>setVisited(Math.floor(progress.points))})
  return ()=>{tween.kill()}
 },[selection,still])
 useFrame((_,dt)=>{
  if(core.current&&!still){core.current.rotation.y+=Math.min(dt,.04)*.54}
 })
 if(stage!=='hall')return null
 return <>
  <group position={[0,2.07,-10]} ref={core}>
   <mesh><icosahedronGeometry args={[.83,1]}/><meshBasicMaterial color="#64e8ff" wireframe transparent opacity={.74}/></mesh>
   <mesh><icosahedronGeometry args={[.48,0]}/><meshBasicMaterial color="#b9f6ff" transparent opacity={.59}/></mesh>
   {[0,1,2].map(i=><mesh key={i} rotation={[Math.PI/2+(i-1)*.36,0,i*.5]}><torusGeometry args={[1.02+i*.15,.012,6,64]}/><meshBasicMaterial color={i===1?'#ffc685':'#5ceaff'}/></mesh>)}
  </group>
  {portals.map(([label],i)=>{
   const [x,z]=doorway(i)
   return <group key={label} position={[x,2.6,z]}>
    <mesh rotation-y={Math.atan2(-x,-10-z)}><planeGeometry args={[2.35,3.1]}/><meshBasicMaterial transparent color="#34deff" opacity={selection===i?.32:.047} side={2} depthWrite={false}/></mesh>
    <Html center position={[0,1.12,0]} distanceFactor={8} zIndexRange={[6,0]} style={{pointerEvents:'none'}}><span className={'portal-tag '+(selection===i?'selected':'')}>{label}</span></Html>
   </group>
  })}
  {visited>1&&path.length>0&&<Line points={path.slice(0,visited)} color="#63eeff" lineWidth={3} dashed dashSize={.25} gapSize={.16}/>}
  {path.slice(0,visited).filter((_,i)=>i%4===0).map((point,i)=><mesh key={i} position={point} rotation-x={-Math.PI/2}><ringGeometry args={[.105,.15,16]}/><meshBasicMaterial color="#b8fbff"/></mesh>)}
  <Html position={[0,3.11,-9.9]} center distanceFactor={7} zIndexRange={[12,7]} className="spatial-navigation">
   <div className="floating-nav" aria-label="Holographic navigation">{portals.slice(0,reveal).map(([label],i)=><button key={label} aria-pressed={selection===i} onClick={()=>useNexus.setState({selection:i})}>{label}</button>)}</div>
  </Html>
 </>
}
