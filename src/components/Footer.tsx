import Link from "next/link";
import { site } from "@/lib/site";
export default function Footer() {
  return <footer style={{padding:"42px 0",borderTop:"1px solid rgba(255,255,255,.12)"}}>
    <div className="container-editorial" style={{display:"flex",justifyContent:"space-between",gap:24,flexWrap:"wrap",alignItems:"center"}}>
      <div><div style={{fontWeight:700,letterSpacing:".22em"}}>BOSHTAG</div><div style={{fontSize:11,color:"#999",marginTop:8}}>Technology · Creativity · Innovation</div></div>
      <div style={{display:"flex",gap:22,fontSize:11,color:"#aaa"}}><Link href="/">Home</Link><Link href="/#work">Work</Link><Link href="/contact">Contact</Link><a href={`mailto:${site.email}`}>{site.email}</a></div>
      <div style={{fontSize:10,color:"#777"}}>© {new Date().getFullYear()} BOSHTAG. All rights reserved.</div>
    </div>
  </footer>;
}
