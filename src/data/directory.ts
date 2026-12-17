export const rooms = [
  { id:'about', name:'The Study', label:'About & education', color:'#bd906c' },
  { id:'projects', name:'Projects Lab', label:'Selected and independent work', color:'#82a8ad' },
  { id:'skills', name:'Skills Lab', label:'Tools & technologies', color:'#9aaf89' },
  { id:'certificates', name:'Certificate Gallery', label:'Credentials & workshops', color:'#cfaa6c' },
  { id:'journey', name:'Journey Gallery', label:'Experience & milestones', color:'#b698a7' },
  { id:'gaming', name:'Game Room', label:'Gaming & interests', color:'#a39dd3' },
  { id:'contact', name:'Meeting Room', label:'Résumé & contact', color:'#90ad9e' },
] as const
export type RoomId = typeof rooms[number]['id']
export const layout = rooms.map((room,i)=>({...room,side:i%2===0?-1:1,z:-7-Math.floor(i/2)*7}))
