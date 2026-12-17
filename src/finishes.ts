import { CanvasTexture, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace } from 'three'

export type Surface='walnut'|'stone'|'marble'|'linen'|'leather'|'lawn'|'brass'|'glass'
const cache=new Map<string,MeshStandardMaterial>()
const palette:Record<Surface,[string,number,number]> = {
 walnut:['#927151',.43,0],stone:['#bcac92',.74,0],marble:['#c4af93',.23,0],
 linen:['#c1ad92',.96,0],leather:['#72513b',.52,0],lawn:['#46553b',.95,0],
 brass:['#be9360',.29,.78],glass:['#b8c9ce',.13,.2],
}
function hash(x:number,y:number){
 const n=Math.imul(x,374761393)+Math.imul(y,668265263)
 return ((Math.imul(n^(n>>>13),1274126177)>>>0)%65536)/65536
}
function texture(surface:Surface,bump:boolean){
 const size=256
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=size
 const context=canvas.getContext('2d')!
 const pixels=context.createImageData(size,size)
 const tau=2*Math.PI
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size*tau,v=y/size*tau,grain=hash(x,y)-.5
  const cloud=Math.sin(u*3+Math.sin(v*2))*Math.cos(v*3+.6*Math.sin(u*2))
  let value=215+cloud*12+grain*17
  if(surface==='walnut'){
   const curl=u*8+.82*Math.sin(v)+.28*Math.sin(v*3+u*2)
   value=201+Math.sin(curl)*18+Math.sin(curl*4)*9+Math.sin(u*97+Math.sin(v)*.45)*7+grain*12
  }
  if(surface==='marble'){
   const seam=Math.abs(Math.sin(2*u+v+.6*Math.sin(v*3)+cloud*.38))
   value=227+cloud*15-Math.exp(-seam*14)*58-Math.exp(-seam*4)*21+grain*8
  }
  if(surface==='linen')value=217+Math.sin(u*125)*10+Math.cos(v*124)*10+grain*18
  if(surface==='leather')value=218+cloud*9+grain*25
  if(surface==='lawn')value=178+cloud*36+grain*68
  const i=(x+y*size)*4
  pixels.data[i]=value
  pixels.data[i+1]=value+(bump?0:surface==='walnut'?-5:0)
  pixels.data[i+2]=value+(bump?0:surface==='walnut'?-12:0)
  pixels.data[i+3]=255
 }
 context.putImageData(pixels,0,0)
 const map=new CanvasTexture(canvas)
 map.wrapS=map.wrapT=RepeatWrapping
 map.anisotropy=4
 if(!bump)map.colorSpace=SRGBColorSpace
 return map
}
const maps=new Map<Surface,{map:CanvasTexture,bumpMap:CanvasTexture}>()
export function finish(surface:Surface,tint?:string){
 const key=surface+(tint||'')
 const cached=cache.get(key)
 if(cached)return cached
 const [color,roughness,metalness]=palette[surface]
 let detail=maps.get(surface)
 if(!detail&&surface!=='brass'&&surface!=='glass'){
  detail={map:texture(surface,false),bumpMap:texture(surface,true)}
  maps.set(surface,detail)
 }
 const material=new MeshStandardMaterial({
  color:tint||color,roughness,metalness,...detail,
  bumpScale:surface==='stone'?.032:surface==='linen'?.014:.009,
  transparent:surface==='glass',opacity:surface==='glass'?.22:1,
  depthWrite:surface!=='glass',envMapIntensity:surface==='glass'?1.25:.65,
 })
 cache.set(key,material)
 return material
}
