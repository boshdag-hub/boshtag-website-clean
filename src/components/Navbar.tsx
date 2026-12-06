"use client";
import Link from "next/link";
import { useState } from "react";
import { navigation } from "@/lib/site";
export default function Navbar(){const [open,setOpen]=useState(false);return <header className="site-header"><div className="container-editorial nav-wrap"><Link href="/" className="brand" aria-label="BOSHTAG home"><span className="brand-mark">B</span><span>BOSHTAG</span></Link><nav className={`desktop-nav ${open?"is-open":""}`} aria-label="Main navigation">{navigation.map(item=><Link className="nav-link" key={item.label} href={item.href} onClick={()=>setOpen(false)}>{item.label}</Link>)}</nav><Link className="btn btn-primary nav-cta" href="/contact">Start a project <span>↗</span></Link><button className="menu-toggle" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?"✕":"☰"}</button></div></header>}
