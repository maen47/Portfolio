const cards=[ /* ...ภาพโปรเจ็กต์ของคุณ... */ ]
export default function Portfolio(){
  return (
    <section id="work" className="container ">
      <h2 className="section-title">Portfolio</h2>
      <div className="grid">
        {cards.map((c,i)=>(
          <article className="card" key={i}>
            <img src={c.img} alt={c.t}/>
            <div className="body"><b>{c.t}</b></div>
          </article>
        ))}
      </div>
    </section>
  )
}
