import Tilt from 'react-parallax-tilt'
import { TypeAnimation } from 'react-type-animation'

export default function Hero(){
  return (
    <section id="hero" style={{minHeight:'70vh',display:'grid',placeItems:'center',padding:'48px 20px',background:'#0b1220',color:'#e2e8f0'}}>
      <div style={{display:'grid',gap:18,maxWidth:900}}>
        <h1 style={{fontSize:38,lineHeight:1.2}}>Hi 👋 I'm <b>Maen47</b></h1>
        <TypeAnimation
          sequence={['Backend Developer',2000,'API & Database',2000,'NodeJS • C# • PHP',2000]}
          speed={50}
          repeat={Infinity}
          style={{fontSize:18,opacity:.9}}
        />
        <Tilt glareEnable glareBorderRadius="16px">
          <img
            src="https://plus.unsplash.com/premium_photo-1759810626267-28e9606be7f5?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="hero"
            style={{width:'100%',maxHeight:360,objectFit:'cover',borderRadius:16}}
          />
        </Tilt>
      </div>
    </section>
  )
}
