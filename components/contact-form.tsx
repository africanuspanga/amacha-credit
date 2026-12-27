"use client";
import { useState } from "react";
export function ContactForm({ to }: { to: string }) {
  const [done, setDone] = useState(false);
  if (done) return <div className="form" role="status"><h3>Message ready for {to}</h3><p className="note">This is a design preview. Nothing you typed was sent or saved.</p><button className="btn2" style={{ justifySelf: "start" }} onClick={() => setDone(false)}>Write another</button></div>;
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <div className="pair"><div className="f"><label htmlFor="c-n">Name</label><input id="c-n" required autoComplete="name" /></div><div className="f"><label htmlFor="c-p">Phone</label><input id="c-p" type="tel" required autoComplete="tel" /></div></div>
      <div className="f"><label htmlFor="c-e">Email, if you have one</label><input id="c-e" type="email" autoComplete="email" /></div>
      <div className="f"><label htmlFor="c-m">Message</label><textarea id="c-m" required maxLength={1000} /></div>
      <button className="btn2 primary" style={{ justifySelf: "start" }}>Send message</button>
    </form>
  );
}
