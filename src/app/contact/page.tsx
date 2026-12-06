import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export default function ContactPage() {
 return <><Navbar/><main className="container-editorial section">
  <p className="eyebrow">Let's talk / Contact</p>
  <h1 className="display" style={{fontSize:"clamp(54px,8vw,100px)",maxWidth:850,margin:"24px 0 58px"}}>Let's make something <em className="gold">meaningful.</em></h1>
  <div className="contact-layout" style={{display:"grid",gridTemplateColumns:"minmax(0,1.2fr) minmax(240px,.8fr)",gap:80}}>
   <div><h2 className="display" style={{fontSize:34,marginTop:0}}>Tell us about your project.</h2><p style={{color:"#999",fontSize:14,lineHeight:1.8,marginBottom:38}}>Share a few details and the BOSHTAG team will get back to you.</p><ContactForm/></div>
   <aside className="contact-aside" style={{borderLeft:"1px solid rgba(255,255,255,.14)",paddingLeft:32}}>
    <p className="eyebrow">Direct contact</p><h3 className="display" style={{fontSize:28,margin:"18px 0"}}>Start a conversation.</h3><p style={{fontSize:13,color:"#999",lineHeight:1.9}}>Prefer email? Reach us directly and tell us what you have in mind.</p><a className="gold" href={`mailto:${site.email}`}>{site.email}</a><div className="hairline" style={{margin:"28px 0"}}/><Link className="nav-link" href="/">← Back to home</Link>
   </aside>
  </div>
 </main><Footer/></>;
}
