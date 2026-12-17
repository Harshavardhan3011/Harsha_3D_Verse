import {Suspense} from 'react'
import {Box,ExhibitImage,Sign} from './house'
import {Cushion,ExecutiveTable,Furnishing,Pendant} from './furnishings'
import {finish} from './finishes'
import {layout} from './data/directory'
import {certificates,interests,projects} from './portfolio'
import {useHouse} from './state'
type V=[number,number,number]

function Desk({p,width=5.9}:{p:V,width?:number}){
 return <group position={p}>
  <Box p={[0,.77,0]} s={[width,.095,.88]} c="#805b40" surface="walnut" solid/>
  {[-1,1].map(side=><group key={side} position={[side*(width/2-.35),0,0]}>
   <Box p={[0,.36,0]} s={[.67,.72,.79]} c="#745039" surface="walnut" solid/>
   {[.21,.42,.62].map(y=><group key={y}><Box p={[0,y,.397]} s={[.63,.18,.038]} c="#885c3f" surface="walnut"/><Box p={[0,y+.023,.427]} s={[.2,.022,.038]} c="#bd9569" surface="brass"/></group>)}
  </group>)}
  <Box p={[0,.715,.425]} s={[width-.08,.014,.026]} c="#dba46d" glow/>
 </group>
}
function PictureLight({p,width=.6}:{p:V,width?:number}){
 return <group position={p}><Box p={[0,.035,-.05]} s={[.18,.1,.11]} c="#a47746" surface="brass"/>
  <Box p={[0,0,.03]} s={[width,.052,.12]} c="#a47746" surface="brass"/>
  <Box p={[0,-.025,.03]} s={[width*.95,.012,.1]} c="#ffd091" glow/>
 </group>
}
function Bookcase({p,width=1.48}:{p:V,width?:number}){
 return <group position={p}>
  <Box p={[0,1.54,-.17]} s={[width,3.05,.1]} c="#583927" surface="walnut"/>
  {[-1,1].map(side=><Box key={side} p={[side*width/2,1.53,0]} s={[.075,3.04,.42]} c="#876345" surface="walnut"/>)}
  {[.72,1.26,1.81,2.36,2.95].map((y,i)=><group key={y}>
   <Box p={[0,y,0]} s={[width,.055,.41]} c="#8d684a" surface="walnut"/>
   <Box p={[0,y-.043,.15]} s={[width*.94,.014,.025]} c="#ffcb83" glow/>
   {i<4&&Array.from({length:8},(_,j)=>{
    const h=.19+((j*13+i*7)%23)*.01
    const tint=['#4e493d','#343c40','#7e614b','#9a8070','#4e574f'][((j+i)*3)%5]
    return <Box key={j} p={[-width*.39+j*width*.097,y+.029+h/2,.025]} s={[width*.084,h,.24]} c={tint} surface="leather"/>
   })}
  </group>)}
  <Box p={[0,.34,.015]} s={[width,.68,.43]} c="#795337" surface="walnut" solid/>
 </group>
}
function Monitor({p,w=1.04,name,image,activate,bias=0,wall=false}:{p:V,w?:number,name:string,image?:string,activate:()=>void,bias?:number,wall?:boolean}){
 return <group position={p} rotation-y={bias} userData={{interact:activate}}>
  <Box p={[0,.325,0]} s={[w,.55,.08]} c="#17181b"/>
  {wall?<Box p={[0,.323,-.25]} s={[.26,.17,.42]} c="#262628"/>:<>
   <Box p={[0,.071,0]} s={[.085,.18,.093]} c="#252627"/>
   <Box p={[0,.018,.03]} s={[.35,.033,.24]} c="#282b2d"/>
   <Box p={[0,.028,.30]} s={[.53,.022,.19]} c="#252423"/>
  </>}
  {image?<Suspense fallback={null}><ExhibitImage p={[0,.339,.046]} src={image} width={w-.045} height={.47} activate={activate}/></Suspense>:<Sign p={[0,.375,.052]} label={name} width={w-.05} onClick={activate}/>}
  <Sign p={[0,.081,.05]} label={name} width={w*.72} height={.068} onClick={activate}/>
 </group>
}
function Framed({p,src,title,activate,width=1.37,height=.91}:{p:V,src:string,title:string,activate:()=>void,width?:number,height?:number}){
 return <group position={p} userData={{interact:activate}}>
  <Box p={[0,0,0]} s={[width+.15,height+.15,.095]} c="#533622" surface="walnut"/>
  <Box p={[0,0,.052]} s={[width+.082,height+.082,.021]} c="#b58757" surface="brass"/>
  <Box p={[0,0,.066]} s={[width+.024,height+.024,.018]} c="#e7d9bd" surface="linen"/>
  <Suspense fallback={null}><ExhibitImage p={[0,0,.078]} src={src} width={width-.07} height={height-.07} activate={activate}/></Suspense>
  <PictureLight p={[0,height/2+.19,.15]} width={width*.53}/>
  <Sign p={[0,-height/2-.125,.075]} label={title} width={width} height={.10} onClick={activate}/>
 </group>
}
export function SignatureRoom({room}:{room:typeof layout[number]}){
 const open=(item?:number)=>useHouse.setState({panel:{room:room.id,item}})
 const side=room.side
 return <group position={[side*6.9,0,room.z]}>
  <Box p={[0,.013,0]} s={[8.2,.022,6.7]} c="#d3b99b" surface="marble"/>
  <Box p={[0,.028,.38]} s={[4.9,.014,3.2]} c="#918071" surface="linen"/>
  <Box p={[0,1.57,-3.31]} s={[7.87,3.11,.10]} c="#bda68a" surface="stone"/>
  {[-3.84,3.84].map(x=><Box key={x} p={[x,1.58,-3.22]} s={[.17,3.16,.19]} c="#735039" surface="walnut"/>)}
  <Box p={[0,.065,-3.225]} s={[8,.13,.08]} c="#6d4d38" surface="walnut"/>
  <Box p={[0,3.22,0]} s={[7.4,.035,5.65]} c="#cdbb9d" surface="stone"/>
  {[-1,1].map(sign=><group key={sign}>
   <Box p={[sign*3.72,3.18,0]} s={[.034,.035,5.76]} c="#ffc783" glow/>
   <Box p={[0,3.18,sign*2.86]} s={[7.48,.035,.034]} c="#ffc783" glow/>
  </group>)}
  <pointLight position={[0,2.74,-.88]} args={['#ffd1a3',22,8,2]}/>
  <Pendant p={[0,2.81,.39]} r={room.id==='contact'?1.05:.63}/>
  {room.id!=='certificates'&&room.id!=='about'&&<Sign p={[0,2.99,-3.23]} label={room.name} width={2.37} height={.22} onClick={()=>open()}/>}
  {room.id==='about'&&<>
   <Bookcase p={[-2.75,0,-2.97]}/><Bookcase p={[2.75,0,-2.97]}/>
   <Framed p={[0,2.02,-3.18]} width={.96} height={1.29} src="/assets/profile/harsha.jpg" title="Harsha Vardhan" activate={()=>open()}/>
   <Desk p={[.15,0,-1.53]} width={2.8}/>
   <Monitor p={[.43,.82,-1.59]} name="Biography & education" activate={()=>open()}/>
   <Armchair p={[.55,0,-.50]} rotation={2.9}/>
  </>}
  {room.id==='projects'&&[-1,0,1].map((bank,j)=><group key={bank} position={j===0?[-3.39,0,.05]:j===1?[0,0,-2.88]:[3.39,0,.05]} rotation-y={j===0?Math.PI/2:j===2?-Math.PI/2:0}>
   <Desk p={[0,0,0]} width={5.8}/>
   <Box p={[0,1.82,-.45]} s={[5.8,2.06,.12]} c="#785138" surface="walnut"/>
   <Box p={[0,2.77,-.32]} s={[5.7,.038,.12]} c="#ffce91" glow/>
   {projects.slice(j*6,j*6+6).map((project,i)=><Monitor key={project.slug} p={[(i%3-1)*1.74,i<3?.82:1.60,.005]} w={1.22} wall={i>=3} name={project.title} image={project.images[0]} activate={()=>open(j*6+i)}/>)}
  </group>)}
  {room.id==='skills'&&<>
   <Desk p={[.08,0,-2.72]} width={4.6}/>
   {['Frontend engineering','APIs & data','AI & automation'].map((label,i)=><Monitor key={label} p={[(i-1)*1.43,.82,-2.70]} w={1.33} name={label} activate={()=>open()}/>)}
   {[-3.1,3.1].map(x=><group key={x} position={[x,0,-2.9]}>
    <Box p={[0,1.26,0]} s={[.72,2.48,.61]} c="#272a2b" solid/>
    {Array.from({length:9},(_,j)=><group key={j}><Box p={[0,.25+j*.223,.319]} s={[.59,.145,.024]} c="#494849"/><Box p={[.21,.25+j*.223,.337]} s={[.045,.013,.015]} c={j%3?'#61b7c5':'#e1a963'} glow/></group>)}
    <Box p={[0,1.27,.36]} s={[.66,2.39,.017]} c="#9ebcbe" surface="glass"/>
   </group>)}
   <Armchair p={[.21,0,-1.47]} rotation={3.04}/>
  </>}
  {room.id==='certificates'&&certificates.map((certificate,i)=><Framed key={certificate.id} p={[(i<4?i-1.5:i-5)*1.72,i<4?2.13:.92,-3.15]} src={certificate.image} title={certificate.title} activate={()=>open(i)}/>)}
  {room.id==='journey'&&<>
   <Box p={[0,.42,-2.88]} s={[6.9,.83,.75]} c="#79543a" surface="walnut" solid/>
   <Box p={[0,.865,-2.88]} s={[7,.065,.85]} c="#c7ad90" surface="marble"/>
   {certificates.map((c,i)=><group key={c.id} position={[(i-3)*.96,.96,-2.73]}>
    <Box p={[0,.43,0]} s={[.91,.91,.05]} c="#927053" surface="walnut"/>
    <Sign p={[0,.50,.039]} label={c.date} width={.84} height={.16} onClick={()=>open()}/>
    <Sign p={[0,.29,.039]} label={c.title} width={.84} height={.16} onClick={()=>open()}/>
    <Box p={[0,.43,.14]} s={[.9,.91,.02]} c="#c8baa6" surface="glass"/>
    <PictureLight p={[0,1.02,.15]} width={.56}/>
   </group>)}
   <Sign p={[0,2.35,-3.19]} label="Education, projects & milestones" width={4.3} height={.43} onClick={()=>open()}/>
  </>}
  {room.id==='gaming'&&<>
   <Desk p={[0,0,-2.64]} width={5.9}/>
   <pointLight position={[0,1.54,-2.96]} args={['#3ea8a0',14,4,2]}/>
   {['Free Fire','Gaming & interests','Escape horror'].map((label,i)=><Monitor key={label} p={[(i-1)*1.43,.84,-2.63]} w={1.36} bias={(1-i)*.15} name={label} activate={()=>open(i===1?undefined:i===0?0:1)}/>)}
   <mesh position={[2.13,1.04,-2.40]} rotation-y={-.25} material={finish('leather')}><torusGeometry args={[.16,.028,10,32,Math.PI]}/></mesh>
   <Box p={[2.13,.905,-2.39]} s={[.32,.08,.12]} c="#333235"/>
   <Armchair p={[.11,0,-1.47]} rotation={3.12}/>
   <Bookcase p={[-2.77,0,-3.05]} width={1.1}/>
  </>}
  {room.id==='contact'&&<>
   <ExecutiveTable p={[.65,0,-.16]} meeting/>
   <Box p={[.65,.34,-.16]} s={[2.78,.73,1.38]} c="#5c3927" solid surface="walnut" visible={false}/>
   {[[-.48,1.04,0],[1.6,1.04,0],[-.48,-1.38,Math.PI],[1.6,-1.38,Math.PI]].map(([x,z,rotation])=><Armchair key={x+','+z} p={[x,0,z]} rotation={rotation}/>)}
   <Monitor p={[.65,.80,-.39]} name="Résumé & contact" activate={()=>open()}/>
   <Sign p={[1.15,2.01,-3.18]} label="Résumé & professional links" width={3.5} height={.58} onClick={()=>open()}/>
   <Bookcase p={[-2.6,0,-2.98]}/>
  </>}
 </group>
}
export function Armchair({p,rotation=0}:{p:V,rotation?:number}){
 return <group position={p} rotation-y={rotation}>
  <Suspense fallback={<Cushion p={[0,.41,0]} s={[.69,.27,.68]} color="#b3a08a"/>}>
   <Furnishing asset="modern_arm_chair_01" p={[0,0,0]} size={[.8,.91,.83]} rotation={Math.PI}/>
  </Suspense>
  <Box p={[0,.37,0]} s={[.69,.69,.68]} c="#a68d70" visible={false} solid/>
 </group>
}
