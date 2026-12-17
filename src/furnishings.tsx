import {useMemo} from 'react'
import {RoundedBox,useGLTF} from '@react-three/drei'
import {Box3,Vector3} from 'three'
import {finish} from './finishes'
type V=[number,number,number]

export function Furnishing({asset,size,p,rotation=0}:{asset:string,size:V,p:V,rotation?:number}){
 const {scene}=useGLTF('/models/'+asset+'.glb',false)
 const model=useMemo(()=>{
  const object=scene.clone(true)
  const box=new Box3().setFromObject(object)
  const center=box.getCenter(new Vector3())
  const bounds=box.getSize(new Vector3())
  object.position.set(-center.x,-box.min.y,-center.z)
  object.traverse(child=>{child.castShadow=true;child.receiveShadow=true})
  return {object,bounds}
 },[scene])
 return <group position={p} rotation-y={rotation} scale={[size[0]/model.bounds.x,size[1]/model.bounds.y,size[2]/model.bounds.z]}>
  <group><primitive object={model.object}/></group>
 </group>
}

export function Cushion({p,s,color,angle=0}:{p:V,s:V,color:string,angle?:number}){
 return <RoundedBox position={p} rotation-z={angle} args={s} radius={Math.min(...s)*.36} smoothness={2} castShadow receiveShadow material={finish('linen',color)}/>
}

export function Pendant({p,r=1}:{p:V,r?:number}){
 return <group position={p}>
  {[0,1,2].map(i=>{
   const a=i*Math.PI*2/3
   return <mesh key={i} position={[Math.cos(a)*r*.77,.26,Math.sin(a)*r*.77]} material={finish('brass')}><cylinderGeometry args={[.009,.009,.56,6]}/></mesh>
  })}
  <mesh rotation-x={Math.PI/2} material={finish('brass')}><torusGeometry args={[r,.036,10,56]}/></mesh>
  <mesh position={[0,-.027,0]} rotation-x={Math.PI/2}><torusGeometry args={[r,.018,8,56]}/><meshBasicMaterial color="#ffdcaa" toneMapped={false}/></mesh>
 </group>
}

export function ExecutiveTable({p,meeting=false}:{p:V,meeting?:boolean}){
 return <group position={p}>
  <mesh position={[0,.75,0]} scale={[meeting?1.75:1.4,1,meeting?.89:.58]} castShadow receiveShadow material={finish('walnut')}><cylinderGeometry args={[1,1,.09,48]}/></mesh>
  <mesh position={[0,.37,0]} scale={[meeting?.89:.63,1,meeting?.44:.31]} material={finish('walnut','#734d37')} castShadow><cylinderGeometry args={[.82,1,.69,35]}/></mesh>
  <mesh position={[0,.045,0]} scale={[meeting?.89:.63,1,meeting?.44:.31]} material={finish('brass')}><cylinderGeometry args={[1,1,.06,35]}/></mesh>
 </group>
}
