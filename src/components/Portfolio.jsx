const cards = [
  { t:'REST API', img:'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop' },
  { t:'Auth + JWT', img:'https://images.unsplash.com/photo-1527430253228-e93688616381?q=80&w=1200&auto=format&fit=crop' },
  { t:'Admin Dashboard', img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop' },
]

export default function Portfolio(){
  return (
    <section id="work" style={{padding:'56px 20px',background:'#111827',color:'#e5e7eb'}}>
      <h2 style={{margin:'0 0 20px 0'}}>Portfolio</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:20}}>
        {cards.map((c,i)=>(
          <article key={i} style={{borderRadius:14,overflow:'hidden',background:'#0b1220',border:'1px solid #1f2937'}}>
            <img src={c.img} alt={c.t} style={{width:'100%',height:160,objectFit:'cover'}} />
            <div style={{padding:14}}>
              <b>{c.t}</b>
              <p style={{fontSize:13,opacity:.8,marginTop:6}}>Short description.</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
