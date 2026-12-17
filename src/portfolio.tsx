import {rooms,type RoomId} from './data/directory'
import {resumeData as profile} from './data/resume'
import {projects} from './data/projects'
import {skills} from './data/skills'
import {socialLinks} from './data/socialLinks'
import {certificates} from './data/certificates'

export {projects, certificates}
export const interests = [
 {title:'Free Fire',desc:'Squad coordination, tactical looting and clutch moments.'},
 {title:'Escape horror',desc:'Stealth, atmospheric sound design and escape puzzles in games including Granny and Granny 2.'},
]

export function Section({id,item}:{id:RoomId,item?:number}){
 const room=rooms.find(r=>r.id===id)!
 const selected=<T,>(records:T[])=>item===undefined?records:records.slice(item,item+1)
 return <section id={id} className="portfolio-section">
   <p className="eyebrow">{room.name}</p><h2>{room.label}</h2>
   {id==='about'&&<><div className="profile"><img src="/assets/profile/harsha.jpg" alt="Harsha Vardhan" loading="lazy"/><div><h3>{profile.name}</h3><p>{profile.summary}</p><p>Visakhapatnam, India</p></div></div><h3>Education</h3>{profile.education.map(e=><article key={e.id}><h4>{e.degree}</h4><p>{e.school} · {e.year} · {e.grade}</p><p>{e.desc}</p></article>)}</>}
   {id==='projects'&&<div className="cards">{selected(projects).map(p=><article key={p.slug}>
    <p className="eyebrow">{p.type} · {p.year} · {p.status}</p><h3>{p.title}</h3><p>{p.desc}</p>
    <ul>{p.features.map(feature=><li key={feature}>{feature}</li>)}</ul><p>{p.tech.join(' · ')}</p>
    <div className="gallery">{p.images.map((img,i)=><a key={img} href={img.startsWith('/')?img:undefined} target="_blank" rel="noreferrer"><img loading="lazy" src={img} alt={p.title+(img.startsWith('/')?' screenshot '+(i+1):' illustrated overview')}/></a>)}</div>
    <div className="links">{p.github&&<a href={p.github}>Source code ↗</a>}{p.link&&<a href={p.link}>Live site ↗</a>}</div>
   </article>)}</div>}
   {id==='skills'&&[...new Set([...Object.keys(profile.skills),...skills.map(s=>s.category)])].map(category=><details key={category} open><summary>{category}</summary><div className="chips">{[...new Set([...(Object.entries(profile.skills).find(([key])=>key===category)?.[1]??[]),...skills.filter(s=>s.category===category).map(s=>s.name)])].map(s=><span key={s} title={skills.find(k=>k.name===s)?.desc}>{s}</span>)}</div></details>)}
   {id==='certificates'&&<div className="cards">{selected(certificates).map(c=><article key={c.id}><a href={c.image} target="_blank" rel="noreferrer"><img src={c.image} loading="lazy" alt={'Open full-resolution certificate: '+c.title}/></a><h3>{c.title}</h3><p>{c.issuer} · {c.date}</p><p>{c.type}</p></article>)}</div>}
   {id==='journey'&&<><p>Independent development across full-stack applications, applied AI, research tooling and automation.</p>{certificates.map(c=><details key={c.id}><summary>{c.date} · {c.title}</summary><p>{c.issuer} · {c.type}</p></details>)}</>}
   {id==='gaming'&&selected(interests).map(g=><article key={g.title}><h3>{g.title}</h3><p>{g.desc}</p></article>)}
   {id==='contact'&&<><div className="links"><a href={profile.pdfPath}>View résumé</a><a href={profile.pdfPath} download>Download résumé</a><a href={socialLinks.github}>GitHub</a><a href={socialLinks.linkedin}>LinkedIn</a><a href={socialLinks.instagram}>Instagram</a><a href={socialLinks.emailHref}>Email Harsha</a></div>
    <form onSubmit={e=>{e.preventDefault();const fields=new FormData(e.currentTarget);location.href=profile.email?'mailto:'+profile.email+'?subject='+encodeURIComponent(String(fields.get('subject')))+'&body='+encodeURIComponent(String(fields.get('message'))):''}}>
     <label>Subject<input name="subject" required maxLength={120}/></label><label>Message<textarea name="message" required maxLength={1800} rows={5}/></label><button className="primary">Open email draft</button>
    </form></>}
 </section>
}
export function Portfolio({back,failed=false}:{back:()=>void,failed?:boolean}){
 return <main className="portfolio">
  <a href="#portfolio-content" className="skip">Skip to portfolio</a>
  <header><img src="/assets/logo.png" alt="" width="44" height="44"/><button onClick={back}>{failed?'Retry 3D mansion':'Return to mansion'}</button></header>
  <div id="portfolio-content" className="portfolio-intro"><p className="eyebrow">Quick View Portfolio</p><h1>Harsha Vardhan<span>.</span></h1><p>{profile.role}</p>{failed&&<p role="status">The 3D mansion is unavailable on this device. Browse the portfolio below.</p>}</div>
  <nav aria-label="Portfolio sections">{rooms.map(r=><a key={r.id} href={'#'+r.id}>{r.name}</a>)}</nav>
  {rooms.map(r=><Section key={r.id} id={r.id}/>)}
 </main>
}
