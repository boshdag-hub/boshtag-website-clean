import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services, projects, capabilities } from "@/lib/data";

export default function HomePage() {
 return <>
  <Navbar />
  <main>
   <section className="container-editorial hero-grid">
    <div>
     <p className="eyebrow">Technology · Creativity · Innovation</p>
     <h1 className="display" style={{fontSize:"clamp(58px,8vw,108px)",margin:"28px 0"}}>We build the <em className="gold">future</em> of digital experiences.</h1>
     <p className="serif" style={{fontSize:18,lineHeight:1.8,color:"rgba(245,240,232,.68)",maxWidth:540}}>We transform ambitious ideas into meaningful digital experiences through technology, creativity and intelligent design.</p>
     <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:34}}><Link className="btn btn-gold" href="/contact">Start a project ↗</Link><Link className="btn btn-outline" href="#work">Explore our work ↓</Link></div>
    </div>
    <div className="hero-art" aria-label="Abstract BOSHTAG brand artwork"><div className="art-orbit"/><div className="art-caption"><span>Independent digital studio</span><span>Est. BOSHTAG</span></div></div>
   </section>

   <section className="section" id="about" style={{background:"#111110"}}>
    <div className="container-editorial" style={{display:"grid",gridTemplateColumns:"1fr 1.4fr",gap:60,alignItems:"start"}}>
     <p className="eyebrow">01 / Who we are</p>
     <div><h2 className="display" style={{fontSize:"clamp(38px,5vw,66px)",margin:"0 0 26px"}}>Ideas deserve <span className="gold">exceptional</span> execution.</h2><p className="serif" style={{fontSize:17,lineHeight:1.9,color:"#aaa",maxWidth:720}}>BOSHTAG is a technology and creative brand focused on building useful digital products, memorable identities and thoughtful experiences. We bring design and development together to help ideas become reality.</p></div>
    </div>
   </section>

   <section className="section" id="services">
    <div className="container-editorial">
     <p className="eyebrow">02 / What we do</p><h2 className="display" style={{fontSize:"clamp(44px,6vw,76px)",margin:"22px 0 48px"}}>Our <span className="gold">expertise.</span></h2>
     {services.map(([n,title,desc])=><div className="service-row" key={n}><span className="gold" style={{fontSize:12}}>{n}</span><h3 style={{fontFamily:"var(--font-playfair)",fontSize:24,fontWeight:400,margin:0}}>{title}</h3><p style={{color:"#999",fontSize:13,lineHeight:1.8,margin:0}}>{desc}</p></div>)}
    </div>
   </section>

   <section className="section" id="work" style={{background:"#111110"}}>
    <div className="container-editorial">
     <div style={{display:"flex",justifyContent:"space-between",gap:20,alignItems:"end",flexWrap:"wrap"}}><div><p className="eyebrow">03 / Selected work</p><h2 className="display" style={{fontSize:"clamp(44px,6vw,76px)",margin:"22px 0 42px"}}>Made with <span className="gold">intention.</span></h2></div><Link className="nav-link" href="/contact">Discuss a project ↗</Link></div>
     <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:18}}>
      {projects.map(p=><article className="project-card" key={p.name}><div><div className={`project-art ${p.tone}`}><span>{p.name}</span></div><p className="eyebrow">{p.category}</p><h3 className="display" style={{fontSize:34,margin:"12px 0"}}>{p.name}</h3><p style={{fontSize:13,lineHeight:1.8,color:"#999"}}>{p.description}</p></div><span className="gold" style={{fontSize:10,letterSpacing:".2em"}}>PORTFOLIO CONCEPT ↗</span></article>)}
     </div>
    </div>
   </section>

   <section className="section">
    <div className="container-editorial" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:50}}>
     <div><p className="eyebrow">04 / Our toolkit</p><h2 className="display" style={{fontSize:"clamp(42px,5vw,66px)",margin:"22px 0"}}>Built on <span className="gold">modern</span> foundations.</h2><p style={{color:"#999",lineHeight:1.8,fontSize:14}}>The right tools, selected for the problem — with a focus on quality, usability and lasting value.</p></div>
     <div style={{display:"flex",flexWrap:"wrap",gap:10,alignContent:"center"}}>{capabilities.map(c=><span key={c} style={{border:"1px solid rgba(199,167,122,.3)",borderRadius:99,padding:"12px 17px",fontSize:11,color:"#d8c4a7"}}>{c}</span>)}</div>
    </div>
   </section>

   <section className="section" style={{background:"#171613",textAlign:"center"}}>
    <div className="container-editorial"><p className="eyebrow">05 / Let's create</p><h2 className="display" style={{fontSize:"clamp(48px,7vw,88px)",maxWidth:850,margin:"24px auto"}}>Have an idea worth <em className="gold">building?</em></h2><p style={{color:"#aaa",fontSize:14,marginBottom:32}}>Let's turn your next big idea into something real.</p><Link className="btn btn-gold" href="/contact">Tell us about it ↗</Link></div>
   </section>
  </main>
  <Footer />
 </>;
}
