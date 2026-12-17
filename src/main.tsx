import React, {Component, Suspense, lazy, useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {layout, rooms} from './data/directory'
import {useHouse,touch} from './state'
import {Portfolio, Section} from './portfolio'
import {setHouseAudio} from './house-audio'
import './style.css'
const World = lazy(()=>import('./world'))

class WorldBoundary extends Component<{children:React.ReactNode},{failed:boolean}> {
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<Portfolio back={()=>location.reload()} failed/>:this.props.children}
}

function Explorer(){
 const house=useHouse()
 const [quick,setQuick]=useState(location.hash==='#portfolio'||rooms.some(room=>'#'+room.id===location.hash))
 const [directory,setDirectory]=useState(false)
 const [settings,setSettings]=useState(false)
 const [audio,setAudio]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  if(house.panel){document.exitPointerLock?.();dialog.current?.showModal()}
  else dialog.current?.close()
 },[house.panel])
 const close=()=>useHouse.setState({panel:null})
 if(quick)return <Portfolio back={()=>{history.replaceState(null,'',location.pathname);setQuick(false)}}/>
 return <main className="experience">
  <Suspense fallback={<div className="loading" role="status">Preparing the mansion…</div>}><World/></Suspense>
  <header className="topbar"><a className="brand" href="./" aria-label="HarshaVerse home"><span>HV</span> HARSHA<span className="wordmark">VERSE</span></a>
   <button onClick={()=>{document.exitPointerLock?.();history.replaceState(null,'','#portfolio');setQuick(true)}}>Quick View Portfolio <span aria-hidden="true">↗</span></button></header>
  {!house.inside ? <section className="arrival"><p className="eyebrow">An interactive portfolio</p><h1>Harsha Vardhan<span>.</span></h1><p>AI Full Stack Developer</p><button className="primary" disabled={!house.ready} onClick={house.enter}>Enter the mansion <span aria-hidden="true">→</span></button></section> :
  <><div className="location"><span aria-hidden="true">◆</span> {house.location}</div>
   {house.locked&&<div className="crosshair" aria-hidden="true">+</div>}
   <div className="utility"><button onClick={()=>{document.exitPointerLock?.();setSettings(false);setDirectory(!directory)}} aria-expanded={directory}>Room map</button>
   <button onClick={()=>house.navigate('hub')}>Reset position</button>
   <select aria-label="Graphics quality" value={house.quality} onChange={e=>useHouse.setState({quality:e.target.value})}>{['Low','Medium','High','Ultra'].map(q=><option key={q}>{q}</option>)}</select>
   <button className="settings-trigger" aria-label="Mansion settings" aria-expanded={settings} onClick={()=>{document.exitPointerLock?.();setDirectory(false);setSettings(!settings)}}>⚙</button></div>
   {settings&&<div className="directory mansion-settings">
    <label>Look sensitivity<input type="range" min=".4" max="2" step=".1" value={house.sensitivity} onChange={e=>useHouse.setState({sensitivity:Number(e.target.value)})}/></label>
    <button aria-pressed={audio} onClick={()=>{setHouseAudio(!audio);setAudio(!audio)}}>Door sounds {audio?'on':'off'}</button>
   </div>}
   {directory&&<nav className="directory" aria-label="Room map"><button aria-current={house.location==='Living Room'?'location':undefined} onClick={()=>{house.navigate('hub');setDirectory(false)}}>Living Room</button><div>{layout.map(room=><button key={room.id} aria-current={house.location===room.name?'location':undefined} onClick={()=>{house.navigate(room.id);setDirectory(false)}}><span style={{color:room.color}}>◆</span> {room.name}</button>)}</div></nav>}
   <button className="joystick" aria-label="Touch movement joystick" onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))return;const r=e.currentTarget.getBoundingClientRect();touch.x=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/28));touch.z=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/28));touch.onChange?.()}} onLostPointerCapture={()=>{touch.x=0;touch.z=0;touch.onChange?.()}}>✥</button>
   <footer className="controls"><span>WASD / arrows · Walk</span><span>Drag / P · Look</span><span>E · Interact</span></footer></>}
  <dialog ref={dialog} onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close()}}>
   {house.panel&&<div className="dialog-body"><button className="close" onClick={close} aria-label="Close exhibit">×</button>
    {house.panel.room==='hub'?<><p className="eyebrow">Living Room</p><h2>Welcome to HarshaVerse</h2><p>Walk with WASD or the arrow keys, drag to look around, and press E to interact. Click the floor to walk there. On touchscreens, use the joystick and swipe to look.</p><nav className="hub-links">{rooms.map(r=><button key={r.id} onClick={()=>house.navigate(r.id)}>{r.name} →</button>)}</nav></>:<Section id={house.panel.room} item={house.panel.item}/>}</div>}
  </dialog>
 </main>
}
createRoot(document.getElementById('root')!).render(<WorldBoundary><Explorer/></WorldBoundary>)
