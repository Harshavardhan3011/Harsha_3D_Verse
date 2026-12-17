import {useLayoutEffect,useRef} from 'react'
import {InstancedMesh,Matrix4,Quaternion,Vector3} from 'three'
import {finish} from './finishes'
import {Box} from './house'
type V=[number,number,number]
function Tree({p,scale=1}:{p:V,scale?:number}){
 const leaves=useRef<InstancedMesh>(null)
 useLayoutEffect(()=>{
  const mesh=leaves.current!
  const transform=new Matrix4(),rotation=new Quaternion(),position=new Vector3(),size=new Vector3()
  for(let i=0;i<108;i++){
   const ring=i%9,a=i*2.39996,r=.42+(i%13)*.093
   position.set(Math.cos(a)*r,2.72+Math.sin(ring*2.4)*.72+i/172,Math.sin(a)*r*.85)
   size.set(.46+(i%3)*.05,.22+(i%5)*.055,.44)
   transform.compose(position,rotation,size)
   mesh.setMatrixAt(i,transform)
  }
  mesh.instanceMatrix.needsUpdate=true
  mesh.computeBoundingSphere()
 },[])
 return <group position={p} scale={scale}>
  <mesh position={[0,1.22,0]} material={finish('walnut','#473825')} castShadow><cylinderGeometry args={[.068,.17,2.44,9]}/></mesh>
  {[-1,1].map(side=><mesh key={side} rotation-z={side*.54} position={[-side*.33,1.98,0]} material={finish('walnut','#473825')}><cylinderGeometry args={[.043,.09,1.54,7]}/></mesh>)}
  <instancedMesh ref={leaves} args={[undefined,undefined,108]} receiveShadow><icosahedronGeometry args={[1,0]}/><meshStandardMaterial color="#525f3a" roughness={.92}/></instancedMesh>
 </group>
}
export function Gardens(){
 return <>
  <Box p={[0,-.28,1]} s={[74,.5,82]} c="#515e3f" surface="lawn"/>
  {[-1,1].map(side=><group key={side}>
   {[[-15,-2,1.42],[-12,5,1.15],[-14,10,1.55],[-18,8,1.65],[-14,-9,1.37]].map(([x,z,s])=><Tree key={x+','+z} p={[side*x,0,z]} scale={s}/>)}
   {[4.5,7.35,10.2].map((z,i)=><Tree key={z} p={[side*(6.2+i%2*2.25),0,z]} scale={.49+i%2*.23}/>)}
   <Box p={[side*4.48,.043,4.92]} s={[1.62,.16,5.45]} c="#9e8b76" surface="stone"/>
   <Box p={[side*4.48,.131,4.92]} s={[1.37,.025,5.14]} c="#456063" surface="glass"/>
   <Box p={[side*4.48,.112,4.92]} s={[1.34,.025,5.1]} c="#273d3d"/>
   <Box p={[side*3.77,.135,4.92]} s={[.026,.026,4.94]} c="#f0ba83" glow/>
   {[2.8,6.4,10.2,13.4].map(z=><group key={z} position={[side*2.44,0,z]}>
    <Box p={[0,.045,0]} s={[.25,.09,.25]} c="#272521"/>
    <Box p={[0,.32,0]} s={[.15,.54,.15]} c="#ffc987" glow/>
    {[-1,1].flatMap(x=>[-1,1].map(d=><Box key={x+','+d} p={[x*.087,.33,d*.087]} s={[.031,.57,.031]} c="#2d271f"/>))}
    <Box p={[0,.61,0]} s={[.203,.07,.203]} c="#2d271f"/>
   </group>)}
  </group>)}
 </>
}
export function Glazing({p,width,height,columns=4}:{p:V,width:number,height:number,columns?:number}){
 return <group position={p}>
  <Box p={[0,0,0]} s={[width,height,.035]} c="#bdc8c6" surface="glass"/>
  {Array.from({length:columns+1},(_,i)=><Box key={i} p={[width*(i/columns-.5),0,.058]} s={[.062,height+.075,.14]} c="#272622" metal={.57}/>)}
  {[-.5,0,.5].map(k=><Box key={k} p={[0,k*height,.056]} s={[width+.068,.065,.142]} c="#272622" metal={.57}/>)}
 </group>
}
export function Facade(){
 return <>
  {[-1,1].map(side=><group key={side}>
   <Box p={[side*5.97,1.67,.02]} s={[9.74,3.34,.36]} c="#bbaa91" visible={false} solid/>
   <Glazing p={[side*6.0,1.65,.28]} width={8.65} height={2.76} columns={6}/>
   <Box p={[side*6.17,.16,.33]} s={[9.64,.32,.61]} c="#c0ae96" surface="stone"/>
   <Box p={[side*10.68,1.72,.1]} s={[.56,3.43,.77]} c="#bfad94" surface="stone"/>
   <Box p={[side*1.44,2.59,.32]} s={[.36,5.18,.81]} c="#c2ae92" surface="stone"/>
   <Box p={[side*6.36,3.45,.59]} s={[10.14,.34,2.03]} c="#bab09e" surface="stone"/>
   <Box p={[side*6.36,3.28,1.38]} s={[9.87,.03,.038]} c="#ffc389" glow/>
   <Box p={[side*6.6,5.96,-.63]} s={[8.91,.23,5.25]} c="#38332e"/>
   <Box p={[side*6.6,5.8,.47]} s={[8.5,.115,2.84]} c="#9a7453" surface="walnut"/>
   <Box p={[side*6.6,5.73,1.78]} s={[8.3,.025,.044]} c="#ffc98e" glow/>
   <Glazing p={[side*6.44,4.68,-.14]} width={6.89} height={2.2}/>
   <Box p={[side*6.55,4.59,-1.94]} s={[8.15,2.25,.14]} c="#705540" surface="walnut"/>
   <Box p={[side*6.4,4.02,1.11]} s={[8.54,.91,.055]} c="#b1c2be" surface="glass"/>
   <Box p={[side*6.4,4.48,1.11]} s={[8.52,.056,.075]} c="#40352b" metal={.62}/>
   {[3.38,6.65,9.95].map(x=><Box key={x} p={[side*x,4.1,1.11]} s={[.04,.72,.08]} c="#3b3428" metal={.68}/>)}
   <Box p={[side*10.47,4.67,-.09]} s={[.47,2.28,.7]} c="#c4b299" surface="stone"/>
   <pointLight position={[side*5.87,4.98,.24]} args={['#ffbb82',16,7,2]}/>
  </group>)}
  <Glazing p={[0,4.15,.30]} width={2.52} height={2.36} columns={2}/>
  <Box p={[0,5.61,.60]} s={[3.48,.24,2.28]} c="#342e29"/>
  <Box p={[0,5.46,.63]} s={[3.34,.10,2.22]} c="#947150" surface="walnut"/>
  <Box p={[0,5.39,1.64]} s={[3.14,.031,.043]} c="#ffcc8c" glow/>
  <Box p={[0,2.91,.21]} s={[2.42,.39,.43]} c="#63533d" surface="walnut"/>
  <Box p={[0,.022,.61]} s={[4.28,.043,1.14]} c="#c8ad90" surface="marble"/>
  <pointLight position={[0,2.95,.97]} args={['#ffd4a8',18,5.7,2]}/>
 </>
}
