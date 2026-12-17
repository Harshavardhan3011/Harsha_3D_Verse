import {create} from 'zustand'
import type {RoomId} from './data/directory'
export type Exhibit = {room:RoomId|'hub', item?:number}
export const useHouse = create<{
 inside:boolean, location:string, panel:Exhibit|null, target:string|null, sequence:number,
 quality:string, sensitivity:number, locked:boolean, ready:boolean, enter:()=>void, navigate:(id:string)=>void,
}>((set)=>({inside:false,location:'Arrival courtyard',panel:null,target:null,sequence:0,
quality:matchMedia('(pointer:coarse)').matches?'Low':'Medium',sensitivity:1,locked:false,ready:false,
enter:()=>set(s=>({inside:true,target:'hub',sequence:s.sequence+1})),
navigate:(target)=>set(s=>({inside:target!=='outside',target,sequence:s.sequence+1,panel:null}))}))
export const touch:{x:number,z:number,onChange?:()=>void} = {x:0,z:0}
