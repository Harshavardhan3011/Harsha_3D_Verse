let context:AudioContext|undefined
let enabled=false

export function setHouseAudio(next:boolean){
 enabled=next
 if(next){
  context??=new AudioContext()
  void context.resume().catch(()=>undefined)
 }
}

export function playDoorSound(open:boolean){
 if(!enabled||!context||context.state!=='running')return
 const audio=context
 const length=.21
 const buffer=audio.createBuffer(1,Math.ceil(length*audio.sampleRate),audio.sampleRate)
 const samples=buffer.getChannelData(0)
 for(let i=0;i<samples.length;i++){
  const t=i/audio.sampleRate
  samples[i]=(Math.random()*2-1)*Math.exp(-t*(open?16:28))*.18
 }
 const noise=audio.createBufferSource()
 const filter=audio.createBiquadFilter()
 const gain=audio.createGain()
 filter.type='bandpass'
 filter.frequency.value=open?440:220
 filter.Q.value=.73
 gain.gain.value=.27
 noise.buffer=buffer
 noise.connect(filter).connect(gain).connect(audio.destination)
 noise.start()
 noise.onended=()=>{noise.disconnect();filter.disconnect();gain.disconnect()}
}
