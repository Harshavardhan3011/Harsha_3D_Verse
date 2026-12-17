import React,{Component,lazy,Suspense,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Portfolio} from './portfolio'
import {portals,touch,useNexus} from './interactions/nexus'
import './style.css'
import './scenes/nexus.css'
const Scene=lazy(()=>import('./scenes/NexusScene'))

class WorldBoundary extends Component<{children:React.ReactNode},{failed:boolean}> {
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<Portfolio failed back={()=>location.reload()}/>:this.props.children}
}

function Explorer(){
 const {stage,ready,selection,reveal}=useNexus()
 const [quick,setQuick]=useState(location.hash.length>1)
 if(quick)return <Portfolio back={()=>{useNexus.setState({stage:'arrival',ready:false,selection:null,reveal:0});history.replaceState(null,'',location.pathname);setQuick(false)}}/>
 const openPortfolio=()=>{history.replaceState(null,'','#portfolio');setQuick(true)}
 const enter=()=>useNexus.setState({stage:'approach'})
 return <main className="nexus">
  <Suspense fallback={<p className="nexus-loading" role="status">Loading the Nexus…</p>}><Scene/></Suspense>
  <header className="nexus-header"><a href="./"><b>HV</b><span>HarshaVerse</span></a><button onClick={openPortfolio}>Quick View Portfolio ↗</button></header>
  {stage==='arrival'&&<section className="nexus-arrival">
   <p className="eyebrow">Harsha Vardhan</p>
   <h1>The Cinematic<br/>Nexus<span>.</span></h1>
   <button className="nexus-enter" onClick={enter} disabled={!ready}>Enter the Nexus <span>→</span></button>
  </section>}
  {stage==='approach'&&<div className="nexus-arriving" role="status">Approaching the grand hall</div>}
  {stage==='hall'&&<>
   <div className="nexus-location">Grand hall</div>
   <div className="nexus-controls">
    <nav aria-label="Grand hall destinations">{portals.slice(0,reveal).map(([label],i)=><button key={label} aria-pressed={selection===i} onClick={()=>useNexus.setState({selection:i})}>{label}</button>)}</nav>
    <p role="status">{selection===null?'Select a destination to illuminate its doorway.':portals[selection][0]+' doorway highlighted · Gallery interior reserved for a later phase.'}</p>
    <span className="nexus-walk">WASD or arrows to walk · Drag to look</span>
   </div>
   <button className="nexus-stick" aria-label="Touch movement joystick" onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e=>{
    if(!e.currentTarget.hasPointerCapture(e.pointerId))return
    const box=e.currentTarget.getBoundingClientRect()
    touch.x=Math.max(-1,Math.min(1,(e.clientX-box.left-box.width/2)/28))
    touch.z=Math.max(-1,Math.min(1,(e.clientY-box.top-box.height/2)/28))
   }} onLostPointerCapture={()=>{touch.x=0;touch.z=0}}>✥</button>
  </>}
 </main>
}
createRoot(document.getElementById('root')!).render(<WorldBoundary><Explorer/></WorldBoundary>)
