import {create} from 'zustand'
export const portals=[
 ['About Me',-151],['Projects',-12],['Skills',29],['Certificates',70],
 ['Journey',110],['Gaming',151],['Contact',192]
] as const
export const doorway=(index:number,r=9.8)=>{
 const a=portals[index][1]*Math.PI/180
 return [r*Math.cos(a),-10-r*Math.sin(a)] as const
}
export const useNexus=create<{stage:'arrival'|'approach'|'hall',ready:boolean,selection:number|null,reveal:number}>(()=>({
 stage:'arrival',ready:false,selection:null,reveal:0
}))
export const touch={x:0,z:0}
