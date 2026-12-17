import gsap from 'gsap'
import type {Camera} from 'three'
import {Vector3} from 'three'
import {useNexus} from '../interactions/nexus'
// Keep cinematic timing tied to elapsed time on software and low-power GPUs.
gsap.ticker.lagSmoothing(0)
export function arrival(camera:Camera,door:{value:number},light:{value:number},done:()=>void){
 const target=new Vector3(0,4,-2)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const timeline=gsap.timeline({onUpdate:()=>camera.lookAt(target),onComplete:done})
 if(reduced){
  timeline.set(door,{value:2.55}).set(camera.position,{x:0,y:1.66,z:-4})
  timeline.set(target,{x:0,y:1.82,z:-10})
 }else{
  timeline.to(camera.position,{x:0,y:3.5,z:19,duration:2.65,ease:'power2.inOut'})
   .to(target,{x:0,y:3.6,z:0,duration:2.6},0)
   .to(camera.position,{y:2,z:5,duration:2.15,ease:'sine.inOut'},2.65)
   .to(light,{value:4.6,duration:.9},3.6)
   .to(door,{value:2.55,duration:1.55,ease:'power2.inOut'},4.25)
   .to(camera.position,{y:1.66,z:-4,duration:2.4,ease:'power2.inOut'},4.9)
   .to(target,{y:1.82,z:-10,duration:2.05},5.15)
 }
 return timeline
}
export function activatePanels(){
 const progress={value:0}
 return gsap.to(progress,{value:7,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1.25,
  ease:'none',onUpdate:()=>useNexus.setState({reveal:Math.floor(progress.value)}),onComplete:()=>useNexus.setState({reveal:7})})
}
