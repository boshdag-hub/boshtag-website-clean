import Link from "next/link";
import { navigation } from "@/lib/site";

export default function Navbar() {
  return <header style={{borderBottom:"1px solid rgba(255,255,255,.1)"}}>
    <div className="container-editorial" style={{height:82,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <Link href="/" aria-label="BOSHTAG home" style={{display:"flex",alignItems:"center",gap:12}}>
        <span style={{width:34,height:34,border:"1px solid #c7a77a",borderRadius:"50%",display:"grid",placeItems:"center",fontFamily:"var(--font-playfair)",fontSize:23,color:"#c7a77a"}}>B</span>
        <span style={{fontSize:15,fontWeight:700,letterSpacing:".22em"}}>BOSHTAG</span>
      </Link>
      <nav className="desktop-nav" style={{display:"flex",gap:30,alignItems:"center"}}>
        {navigation.map(item=><Link className="nav-link" key={item.label} href={item.href}>{item.label}</Link>)}
      </nav>
      <Link className="btn btn-outline" href="/contact" style={{padding:"12px 17px"}}>Start a project ↗</Link>
    </div>
  </header>;
}
