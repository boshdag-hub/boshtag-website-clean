 "use client";
import { useState } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [status,setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  async function submit(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending");
    const form = event.currentTarget;
    try {
      const response = await fetch(site.formspreeEndpoint, {
        method:"POST", body:new FormData(form), headers:{Accept:"application/json"}
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("success"); form.reset();
    } catch { setStatus("error"); }
  }
  return <form onSubmit={submit} style={{display:"grid",gap:26}}>
    <div><label className="eyebrow" htmlFor="name">Your name</label><input className="field" id="name" name="name" placeholder="How should we address you?" required /></div>
    <div><label className="eyebrow" htmlFor="email">Email address</label><input className="field" id="email" name="email" type="email" placeholder="you@example.com" required /></div>
    <div><label className="eyebrow" htmlFor="service">What do you need?</label><select className="field" id="service" name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Web design & development</option><option>Software development</option><option>UI/UX design</option><option>Mobile app development</option><option>Graphic design & branding</option><option>Digital marketing</option><option>Something else</option></select></div>
    <div><label className="eyebrow" htmlFor="message">Project details</label><textarea className="field" id="message" name="message" rows={4} placeholder="Tell us a little about your idea..." required /></div>
    <button className="btn btn-gold" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending…":"Send project inquiry ↗"}</button>
    {status==="success"&&<p role="status" style={{color:"#c7a77a",fontSize:13}}>Thank you. Your inquiry has been sent.</p>}
    {status==="error"&&<p role="alert" style={{color:"#f0a09a",fontSize:13}}>We couldn't send your message. Please try again or email us directly.</p>}
    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{display:"none"}} />
  </form>;
}
