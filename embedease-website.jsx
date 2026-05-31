import { useState, useEffect, useRef } from "react";

function SEOMeta() {
  useEffect(() => {
    document.title = "Embedease — Complete AI Automation Ecosystem for Businesses";
    const metas = [
      { name: "description", content: "Embedease is a complete AI automation platform. Launch AI chatbots, WhatsApp automation, AI calling agents, CRM automation, and workflow automation in minutes. Setup in 5 minutes. No credit card required." },
      { name: "keywords", content: "AI automation, WhatsApp automation, AI chatbot, AI calling agent, CRM automation, lead generation, workflow automation, AI voice agent, appointment booking, business automation" },
      { name: "robots", content: "index, follow" },
      { name: "author", content: "Embedease" },
      { property: "og:title", content: "Embedease — AI Automation Ecosystem" },
      { property: "og:description", content: "Complete AI Automation Ecosystem. Chatbots, Voice Agents, WhatsApp, CRM, Lead Gen — all in one platform. Setup in 5 minutes." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://embedease.ai" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Embedease — AI Automation Ecosystem" },
      { name: "twitter:description", content: "Launch AI chatbots, calling agents, WhatsApp automation and more in minutes. No credit card required." },
    ];
    metas.forEach(({ name, property, content }) => {
      const sel = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      const el = document.querySelector(sel) || document.createElement("meta");
      if (name) el.setAttribute("name", name);
      if (property) el.setAttribute("property", property);
      el.setAttribute("content", content);
      if (!document.querySelector(sel)) document.head.appendChild(el);
    });
    // Canonical
    if (!document.querySelector('link[rel="canonical"]')) {
      const c = document.createElement("link");
      c.rel = "canonical"; c.href = "https://embedease.ai";
      document.head.appendChild(c);
    }
    // JSON-LD structured data
    if (!document.getElementById("jsonld-org")) {
      const s = document.createElement("script");
      s.id = "jsonld-org"; s.type = "application/ld+json";
      s.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Embedease",
        "url": "https://embedease.ai",
        "logo": "https://embedease.ai/logo.png",
        "contactPoint": [{"@type":"ContactPoint","telephone":"+91-9425625642","contactType":"customer support","availableLanguage":"English","areaServed":"IN"}],
        "sameAs": ["https://twitter.com/embedease","https://linkedin.com/company/embedease"],
        "description": "Embedease is a complete AI automation ecosystem for businesses. Launch AI chatbots, WhatsApp automation, AI calling agents, CRM automation, and workflow automation in minutes."
      });
      document.head.appendChild(s);
    }
    if (!document.getElementById("jsonld-product")) {
      const s = document.createElement("script");
      s.id = "jsonld-product"; s.type = "application/ld+json";
      s.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "Embedease AI Automation Platform",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web, iOS, Android",
        "offers": {"@type":"Offer","price":"2999","priceCurrency":"INR"},
        "description": "Complete AI Automation Ecosystem — AI Chatbots, WhatsApp Automation, AI Voice Agents, CRM Automation, Lead Generation.",
        "aggregateRating": {"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"500"}
      });
      document.head.appendChild(s);
    }
  }, []);
  return null;
}

function Counter({ end, suffix = "", duration = 2200 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const step = end / (duration / 16);
        let cur = 0;
        const timer = setInterval(() => {
          cur = Math.min(cur + step, end);
          setCount(Math.floor(cur));
          if (cur >= end) clearInterval(timer);
        }, 16);
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function useLazyVisible() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Modal({ open, onClose, children }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 900, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.78)", backdropFilter: "blur(6px)" }} />
      <div onClick={e => e.stopPropagation()} style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 500, maxHeight: "90vh", overflowY: "auto", borderRadius: 20 }}>
        {children}
      </div>
    </div>
  );
}

const MBOX = { background: "#0B1220", border: "1px solid rgba(255,140,0,0.25)", borderRadius: 20, overflow: "hidden" };
const MHEAD = { background: "linear-gradient(135deg,#1c0f00,#0d1422)", padding: "26px 28px 18px" };
const MBODY = { padding: "20px 28px 28px" };
const INP = { width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10, padding: "11px 14px", color: "#FFFFFF", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit" };
const LBL = { color: "#CBD5E1", fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", display: "block", marginBottom: 6 };
const PBTN = { width: "100%", background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 800, fontSize: 15, padding: 14, borderRadius: 12, border: "none", cursor: "pointer", fontFamily: "inherit" };

function StartFreeModal({ open, onClose }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", biz: "" });
  const [done, setDone] = useState(false);
  const upd = k => e => setF(p => ({ ...p, [k]: e.target.value }));
  return (
    <Modal open={open} onClose={onClose}>
      <div style={MBOX}>
        <div style={MHEAD}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div><div style={{ color: "#FF8A00", fontWeight: 800, fontSize: 19, marginBottom: 4 }}>Start Free — No Card Required</div><div style={{ color: "#CBD5E1", fontSize: 13 }}>14-day full access. Cancel anytime.</div></div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: "#CBD5E1", fontSize: 24, cursor: "pointer" }}>×</button>
          </div>
        </div>
        <div style={MBODY}>
          {!done ? (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[["name","Full Name","John Smith","text"],["email","Work Email","john@company.com","email"],["phone","Phone","+91 98765 43210","tel"],["biz","Business Type","e.g. Real Estate, Healthcare...","text"]].map(([k,l,p,t]) => (
                  <div key={k}><label style={LBL}>{l.toUpperCase()}</label><input type={t} placeholder={p} value={f[k]} onChange={upd(k)} style={INP} /></div>
                ))}
              </div>
              <button style={{ ...PBTN, marginTop: 20 }} onClick={() => {
                const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
                if (!f.name.trim()) { alert("Please enter your name."); return; }
                if (!emailOk) { alert("Please enter a valid email address."); return; }
                setDone(true);
              }}>Create Free Account →</button>
              <p style={{ color: "#CBD5E1", fontSize: 11, textAlign: "center", marginTop: 10 }}>By signing up you agree to our Terms and Privacy Policy.</p>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 56, marginBottom: 14 }}>🎉</div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 8 }}>You are in, {f.name.split(" ")[0]}!</div>
              <p style={{ color: "#CBD5E1", fontSize: 14, marginBottom: 20 }}>Check <span style={{ color: "#FF8A00" }}>{f.email}</span> for your login link.</p>
              <button style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 700, fontSize: 14, padding: "12px 28px", borderRadius: 10, border: "none", cursor: "pointer" }} onClick={onClose}>Close</button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

function DemoModal({ open, onClose }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", company: "", date: "", time: "" });
  const [done, setDone] = useState(false);
  const upd = k => e => setF(p => ({ ...p, [k]: e.target.value }));
  const slots = ["9:00 AM","10:00 AM","11:00 AM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"];
  return (
    <Modal open={open} onClose={onClose}>
      <div style={MBOX}>
        <div style={MHEAD}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div><div style={{ color: "#FF8A00", fontWeight: 800, fontSize: 19, marginBottom: 4 }}>Book a Live Demo</div><div style={{ color: "#CBD5E1", fontSize: 13 }}>30-min personalized walkthrough with our team.</div></div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: "#CBD5E1", fontSize: 24, cursor: "pointer" }}>×</button>
          </div>
        </div>
        <div style={MBODY}>
          {!done ? (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[["name","Your Name","John Smith","text"],["email","Email","john@company.com","email"],["phone","Phone","+91 98765 43210","tel"],["company","Company","Acme Corp","text"]].map(([k,l,p,t]) => (
                  <div key={k}><label style={LBL}>{l.toUpperCase()}</label><input type={t} placeholder={p} value={f[k]} onChange={upd(k)} style={INP} /></div>
                ))}
                <div><label style={LBL}>PREFERRED DATE</label><input type="date" value={f.date} onChange={upd("date")} min={new Date().toISOString().split("T")[0]} style={{ ...INP, colorScheme: "dark" }} /></div>
                <div>
                  <label style={LBL}>PREFERRED TIME</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {slots.map(s => (
                      <button key={s} onClick={() => setF(p => ({ ...p, time: s }))} style={{ padding: "6px 13px", borderRadius: 8, border: `1px solid ${f.time===s?"#FF8A00":"rgba(255,255,255,0.1)"}`, background: f.time===s?"rgba(255,140,0,0.12)":"rgba(255,255,255,0.03)", color: f.time===s?"#FF8A00":"#CBD5E1", fontSize: 12, cursor: "pointer", fontWeight: 600, fontFamily: "inherit" }}>{s}</button>
                    ))}
                  </div>
                </div>
              </div>
              <button style={{ ...PBTN, marginTop: 18 }} onClick={() => {
                const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
                if (!f.name.trim()) { alert("Please enter your name."); return; }
                if (!emailOk) { alert("Please enter a valid email address."); return; }
                if (!f.date) { alert("Please select a preferred date."); return; }
                if (!f.time) { alert("Please select a preferred time slot."); return; }
                setDone(true);
              }}>Confirm Demo Booking →</button>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontSize: 52, marginBottom: 12 }}>📅</div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, marginBottom: 8 }}>Demo Confirmed!</div>
              <p style={{ color: "#CBD5E1", fontSize: 13, marginBottom: 4 }}><span style={{ color: "#FF8A00" }}>{f.date}</span> at <span style={{ color: "#FF8A00" }}>{f.time}</span></p>
              <p style={{ color: "#CBD5E1", fontSize: 12, marginBottom: 20 }}>Calendar invite sent to {f.email}</p>
              <button style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 700, fontSize: 14, padding: "11px 26px", borderRadius: 10, border: "none", cursor: "pointer" }} onClick={onClose}>Done</button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

function ContactModal({ open, onClose }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", msg: "" });
  const [sent, setSent] = useState(false);
  const upd = k => e => setF(p => ({ ...p, [k]: e.target.value }));
  return (
    <Modal open={open} onClose={onClose}>
      <div style={MBOX}>
        <div style={MHEAD}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div><div style={{ color: "#FF8A00", fontWeight: 800, fontSize: 19, marginBottom: 4 }}>Get in Touch</div><div style={{ color: "#CBD5E1", fontSize: 13 }}>We reply within 2 hours during business hours.</div></div>
            <button onClick={onClose} style={{ background: "none", border: "none", color: "#CBD5E1", fontSize: 24, cursor: "pointer" }}>×</button>
          </div>
        </div>
        <div style={MBODY}>
          {!sent ? (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[["name","Name","Your name","text"],["email","Email","your@email.com","email"],["phone","Phone","+91 94256 25642","tel"]].map(([k,l,p,t]) => (
                  <div key={k}><label style={LBL}>{l.toUpperCase()}</label><input type={t} placeholder={p} value={f[k]} onChange={upd(k)} style={INP} /></div>
                ))}
                <div><label style={LBL}>MESSAGE</label><textarea placeholder="Tell us about your business..." value={f.msg} onChange={upd("msg")} rows={3} style={{ ...INP, resize: "vertical" }} /></div>
              </div>
              <button style={{ ...PBTN, marginTop: 16 }} onClick={() => {
                const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email);
                if (!f.name.trim()) { alert("Please enter your name."); return; }
                if (!emailOk) { alert("Please enter a valid email address."); return; }
                setSent(true);
              }}>Send Message →</button>
              <div style={{ display: "flex", gap: 16, marginTop: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <a href="mailto:shubhamshri.1011@gmail.com" style={{ color: "#FF8A00", fontSize: 12, textDecoration: "none", fontWeight: 600 }}>✉ shubhamshri.1011@gmail.com</a>
                <a href="tel:9425625642" style={{ color: "#FF8A00", fontSize: 12, textDecoration: "none", fontWeight: 600 }}>📞 9425625642</a>
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", padding: "16px 0" }}>
              <div style={{ fontSize: 52, marginBottom: 12 }}>✅</div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, marginBottom: 8 }}>Message Sent!</div>
              <p style={{ color: "#CBD5E1", fontSize: 13, marginBottom: 18 }}>We will respond to {f.email} within 2 hours.</p>
              <button style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 700, fontSize: 14, padding: "11px 26px", borderRadius: 10, border: "none", cursor: "pointer" }} onClick={onClose}>Close</button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

function Nav({ onStart, onDemo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = id => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <nav role="navigation" aria-label="Main navigation" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 500, transition: "all 0.4s", background: scrolled ? "rgba(5,8,22,0.97)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,140,0,0.07)" : "none" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "15px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#FF8A00,#FF5A00)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 17 }}>E</div>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 20, letterSpacing: "-0.03em" }}>Embed<span style={{ color: "#FF8A00" }}>ease</span></span>
        </div>
        <div style={{ display: "flex", gap: 28 }} className="hide-mobile">
          {[["Features","features"],["Industries","industries"],["Pricing","pricing"],["FAQ","faq"]].map(([label,id]) => (
            <button key={id} onClick={() => go(id)} style={{ background: "none", border: "none", color: "#CBD5E1", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", transition: "color 0.2s" }}
              onMouseOver={e => e.currentTarget.style.color = "#FF8A00"} onMouseOut={e => e.currentTarget.style.color = "#CBD5E1"}>{label}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }} className="hide-mobile">
          <button onClick={onDemo} style={{ background: "rgba(255,140,0,0.1)", border: "1px solid rgba(255,140,0,0.3)", color: "#FF8A00", fontWeight: 600, fontSize: 13, padding: "9px 18px", borderRadius: 10, cursor: "pointer", fontFamily: "inherit" }}>Book Demo</button>
          <button onClick={onStart} style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 700, fontSize: 13, padding: "9px 20px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit" }}>Start Free →</button>
        </div>
        <button className="show-mobile" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(p => !p)} style={{ background: "none", border: "none", color: "#fff", fontSize: 24, cursor: "pointer" }}>☰</button>
      </div>
      {menu && (
        <div style={{ background: "rgba(8,10,16,0.98)", borderTop: "1px solid rgba(255,140,0,0.1)", padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {[["Features","features"],["Industries","industries"],["Pricing","pricing"],["FAQ","faq"]].map(([label,id]) => (
            <button key={id} onClick={() => go(id)} style={{ background: "none", border: "none", color: "#E5E7EB", fontSize: 15, fontWeight: 500, cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>{label}</button>
          ))}
          <button onClick={() => { setMenu(false); onDemo(); }} style={{ background: "rgba(255,140,0,0.1)", border: "1px solid rgba(255,140,0,0.3)", color: "#FF8A00", fontWeight: 600, fontSize: 14, padding: "12px", borderRadius: 10, cursor: "pointer", fontFamily: "inherit" }}>Book Demo</button>
          <button onClick={() => { setMenu(false); onStart(); }} style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 700, fontSize: 14, padding: "12px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit" }}>Start Free →</button>
        </div>
      )}
    </nav>
  );
}

function Hero({ onStart, onDemo }) {
  const [chatStep, setChatStep] = useState(0);
  const chatMsgs = [
    { f: "user", t: "Hi, I want to automate my business leads." },
    { f: "ai", t: "What industry are you in — real estate, healthcare, or retail?" },
    { f: "user", t: "Real estate." },
    { f: "ai", t: "I will set up lead capture, site visit booking, and WhatsApp follow-ups. Ready in 5 mins?" },
    { f: "user", t: "Yes, let's go!" },
    { f: "ai", t: "Your AI automation suite is live! 14 leads captured already." },
  ];
  useEffect(() => {
    if (chatStep < chatMsgs.length - 1) {
      const t = setTimeout(() => setChatStep(p => p + 1), 1900);
      return () => clearTimeout(t);
    }
  }, [chatStep]);
  return (
    <section id="home" style={{ background: "#050816", minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, paddingBottom: 60, paddingLeft: 24, paddingRight: 24, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: 0, left: "15%", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,140,0,0.055),transparent 65%)" }} />
        <div style={{ position: "absolute", bottom: 0, right: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(255,69,0,0.04),transparent 65%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,140,0,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,140,0,0.03) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>
      <div style={{ maxWidth: 1200, width: "100%", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }} className="hero-grid">
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,140,0,0.09)", border: "1px solid rgba(255,140,0,0.22)", borderRadius: 100, padding: "6px 16px", marginBottom: 24 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#FF8A00", display: "inline-block", animation: "pulseDot 2s infinite" }} />
            <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>AI AUTOMATION ECOSYSTEM 2026</span>
          </div>
          <h1 aria-label="Automate Your Business with AI" style={{ fontSize: "clamp(38px,5.5vw,72px)", fontWeight: 900, color: "#fff", lineHeight: 1.0, letterSpacing: "-0.04em", marginBottom: 22 }}>
            Automate Your<br /><span style={{ color: "#FF8A00" }}>Business</span><br />with AI
          </h1>
          <p style={{ color: "#CBD5E1", fontSize: "clamp(15px,1.5vw,18px)", lineHeight: 1.75, marginBottom: 34, maxWidth: 480 }}>
            Launch AI chatbots, calling agents, WhatsApp automation, lead systems, and workflow automation in minutes. One platform. Infinite scale.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 40 }}>
            <button onClick={onStart} style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 800, fontSize: 16, padding: "16px 32px", borderRadius: 14, border: "none", cursor: "pointer", boxShadow: "0 8px 32px rgba(255,140,0,0.3)", fontFamily: "inherit", transition: "transform 0.2s,box-shadow 0.2s" }}
              onMouseOver={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(255,140,0,0.42)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(255,140,0,0.3)"; }}>
              Start Free — No Card Needed
            </button>
            <button onClick={onDemo} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", fontWeight: 700, fontSize: 16, padding: "16px 28px", borderRadius: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}
              onMouseOver={e => { e.currentTarget.style.border = "1px solid rgba(255,140,0,0.4)"; e.currentTarget.style.color = "#FF8A00"; }}
              onMouseOut={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#fff"; }}>
              ▶ Book a Demo
            </button>
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {[["⚡","Setup in 5 mins"],["🔒","No credit card"],["🤖","24/7 AI support"],["✅","500+ businesses"]].map(([ic,txt]) => (
              <div key={txt} style={{ display: "flex", alignItems: "center", gap: 6, color: "#CBD5E1", fontSize: 13 }}><span>{ic}</span><span>{txt}</span></div>
            ))}
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", inset: -24, background: "radial-gradient(circle,rgba(255,140,0,0.06),transparent 65%)", borderRadius: 32, pointerEvents: "none" }} />
          <div style={{ background: "#0B1220", border: "1px solid rgba(255,140,0,0.18)", borderRadius: 22, overflow: "hidden", maxWidth: 440, marginLeft: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.5)" }}>
            <div style={{ background: "linear-gradient(135deg,#1c0f00,#0d1422)", padding: "16px 20px", borderBottom: "1px solid rgba(255,140,0,0.1)", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,#FF8A00,#FF5A00)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Embedease AI</div>
                <div style={{ color: "#22c55e", fontSize: 11, fontWeight: 600 }}>● Online — Responds instantly</div>
              </div>
              <div style={{ marginLeft: "auto", background: "rgba(255,140,0,0.12)", border: "1px solid rgba(255,140,0,0.3)", borderRadius: 6, padding: "4px 10px", color: "#FF8A00", fontSize: 11, fontWeight: 800 }}>LIVE</div>
            </div>
            <div style={{ padding: 16, minHeight: 280, display: "flex", flexDirection: "column", gap: 10 }}>
              {chatMsgs.slice(0, chatStep + 1).map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.f === "user" ? "flex-end" : "flex-start", animation: "fadeUp 0.3s ease" }}>
                  <div style={{ maxWidth: "78%", background: m.f === "user" ? "linear-gradient(135deg,#FF8A00,#FF5A00)" : "rgba(255,255,255,0.06)", border: m.f === "ai" ? "1px solid rgba(255,255,255,0.07)" : "none", borderRadius: m.f === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", padding: "10px 14px", color: "#fff", fontSize: 13, lineHeight: 1.55 }}>{m.t}</div>
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ flex: 1, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "10px 14px", color: "#9CA3AF", fontSize: 13 }}>Ask anything...</div>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#FF8A00,#FF5A00)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16 }}>➤</div>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,140,0,0.08)", padding: "12px 16px", display: "flex", justifyContent: "space-around", background: "rgba(255,140,0,0.03)" }}>
              {[["1,247","Leads Today"],["389","Calls Made"],["5.8K","Chats"]].map(([v,l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ color: "#FF8A00", fontWeight: 800, fontSize: 16 }}>{v}</div>
                  <div style={{ color: "#9CA3AF", fontSize: 10, fontWeight: 600 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section style={{ background: "#0B1220", borderTop: "1px solid rgba(255,140,0,0.07)", borderBottom: "1px solid rgba(255,140,0,0.07)", padding: "56px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, textAlign: "center" }} className="stats-grid">
        {[["500","+","Businesses Automated"],["2","M+","AI Conversations"],["92","%","Response Time Reduction"],["4","x","More Leads Generated"]].map(([v,s,l]) => (
          <div key={l}>
            <div style={{ fontSize: "clamp(28px,4vw,50px)", fontWeight: 900, color: "#FF8A00", letterSpacing: "-0.03em" }}><Counter end={parseInt(v)} suffix={s} /></div>
            <div style={{ color: "#CBD5E1", fontSize: 13, marginTop: 6, fontWeight: 500 }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features({ onStart }) {
  const features = [
    { icon: "💬", title: "WhatsApp Automation", desc: "Auto-reply, lead capture, AI conversations, and broadcast campaigns on WhatsApp Business 24/7." },
    { icon: "📞", title: "AI Calling Agents", desc: "Human-like AI voice agents that call, qualify leads, handle objections, and book appointments." },
    { icon: "🤖", title: "AI Chatbots", desc: "Deploy intelligent chatbots on your website, WhatsApp, Instagram, and Facebook in minutes." },
    { icon: "🎯", title: "Lead Generation", desc: "Capture, qualify, and auto-save leads into Google Sheets, CRM, or any tool via webhooks." },
    { icon: "⚙️", title: "CRM Automation", desc: "Sync contacts, trigger follow-up workflows, and automate the entire sales cycle automatically." },
    { icon: "📅", title: "AI Appointment Booking", desc: "AI books meetings, sends reminders, and handles rescheduling without any human involvement." },
    { icon: "🔄", title: "Workflow Automation", desc: "Drag-and-drop visual workflows connecting your tools, triggers, and AI logic seamlessly." },
    { icon: "📊", title: "AI Analytics Dashboard", desc: "Real-time insights on performance, lead quality, call outcomes, and revenue impact." },
    { icon: "🌐", title: "100+ Integrations", desc: "Connect Instagram, Facebook, Google Sheets, HubSpot, Salesforce, Zapier, and many more." },
  ];
  return (
    <section id="features" style={{ background: "#050816", padding: "96px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,140,0,0.08)", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>COMPLETE ECOSYSTEM</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(28px,4vw,54px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 14 }}>
            Everything Your Business<br /><span style={{ color: "#FF8A00" }}>Needs to Automate</span>
          </h2>
          <p style={{ color: "#CBD5E1", fontSize: 17, maxWidth: 500, margin: "0 auto" }}>One platform. Every AI automation tool. Launch in minutes, scale to millions.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="features-grid">
          {features.map(f => (
            <div key={f.title} style={{ background: "#0B1220", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 16, padding: "26px 22px", transition: "all 0.25s", cursor: "default" }}
              onMouseOver={e => { e.currentTarget.style.border = "1px solid rgba(255,140,0,0.22)"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "#101520"; }}
              onMouseOut={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.05)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "#0d1018"; }}>
              <div style={{ fontSize: 30, marginBottom: 14 }}>{f.icon}</div>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: "#CBD5E1", fontSize: 14, lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 44 }}>
          <button onClick={onStart} style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 700, fontSize: 15, padding: "14px 36px", borderRadius: 12, border: "none", cursor: "pointer", boxShadow: "0 6px 24px rgba(255,140,0,0.28)", fontFamily: "inherit" }}>Get Full Access Free →</button>
        </div>
      </div>
    </section>
  );
}

function WhatsAppSection({ onStart }) {
  const [step, setStep] = useState(0);
  const msgs = [
    { f: "user", t: "Hi, I need details on your packages." },
    { f: "ai", t: "Hello! Are you looking for pricing, a demo, or something specific?" },
    { f: "user", t: "Pricing please." },
    { f: "ai", t: "We have Starter at 2999/mo, Growth at 7999/mo, Enterprise on custom. Which fits?" },
    { f: "user", t: "Growth. Can I book a call?" },
    { f: "ai", t: "Done! Booked for tomorrow at 3 PM. Confirmation coming shortly." },
  ];
  useEffect(() => {
    const t = setInterval(() => setStep(p => (p + 1) % msgs.length), 2100);
    return () => clearInterval(t);
  }, []);
  return (
    <section style={{ background: "#0B1220", padding: "96px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="two-col-grid">
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#22c55e", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>WHATSAPP AUTOMATION</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 18 }}>
            AI That Replies on<br /><span style={{ color: "#22c55e" }}>WhatsApp 24/7</span>
          </h2>
          <p style={{ color: "#CBD5E1", fontSize: 16, lineHeight: 1.75, marginBottom: 26 }}>
            Never miss a lead. Our AI handles inquiries, qualifies leads, books appointments, and syncs everything to your CRM automatically.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: 11 }}>
            {["Auto-reply to any WhatsApp message instantly","Qualify leads with AI conversation flows","Broadcast campaigns to segmented contacts","Auto-sync leads to Google Sheets or CRM","Human handoff when needed"].map(item => (
              <li key={item} style={{ display: "flex", alignItems: "center", gap: 10, color: "#CBD5E1", fontSize: 14 }}>
                <span style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#22c55e", fontSize: 11, flexShrink: 0 }}>✓</span>
                {item}
              </li>
            ))}
          </ul>
          <button onClick={onStart} style={{ background: "#22c55e", color: "#000", fontWeight: 800, fontSize: 14, padding: "13px 28px", borderRadius: 12, border: "none", cursor: "pointer", fontFamily: "inherit" }}>Get WhatsApp Automation →</button>
        </div>
        <div>
          <div style={{ background: "#0B1220", border: "1px solid rgba(34,197,94,0.12)", borderRadius: 20, overflow: "hidden", maxWidth: 370, marginLeft: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
            <div style={{ background: "#128C7E", padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 14 }}>AI</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Embedease AI Bot</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>Online — Responds instantly</div>
              </div>
            </div>
            <div style={{ padding: 14, minHeight: 240, display: "flex", flexDirection: "column", gap: 9, background: "#E5DDD5" }}>
              {msgs.slice(0, step + 1).map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.f === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "80%", background: m.f === "user" ? "#DCF8C6" : "#fff", borderRadius: m.f === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px", padding: "8px 12px", color: "#111", fontSize: 13, lineHeight: 1.5, boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>{m.t}</div>
                </div>
              ))}
            </div>
            <div style={{ padding: "10px 14px", background: "#F0F0F0", display: "flex", gap: 10, alignItems: "center" }}>
              <div style={{ flex: 1, background: "#fff", borderRadius: 20, padding: "9px 14px", color: "#E5E7EB", fontSize: 13 }}>Type a message...</div>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#128C7E", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16 }}>➤</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CallingSection({ onStart }) {
  const [callOn, setCallOn] = useState(false);
  const [secs, setSecs] = useState(0);
  const [wave, setWave] = useState(0);
  useEffect(() => {
    if (!callOn) { setSecs(0); return; }
    const t1 = setInterval(() => setSecs(p => p + 1), 1000);
    const t2 = setInterval(() => setWave(p => (p + 6) % 360), 50);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, [callOn]);
  const fmt = s => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  return (
    <section style={{ background: "#050816", padding: "96px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="two-col-grid">
        <div>
          <div style={{ background: "#0B1220", border: "1px solid rgba(255,140,0,0.15)", borderRadius: 24, padding: "36px 28px", textAlign: "center", maxWidth: 320, margin: "0 auto", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
            <div style={{ position: "relative", width: 96, height: 96, margin: "0 auto 20px" }}>
              {callOn && <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: "2px solid rgba(255,140,0,0.4)", animation: "ringOut 1.5s infinite" }} />}
              {callOn && <div style={{ position: "absolute", inset: -18, borderRadius: "50%", border: "1px solid rgba(255,140,0,0.2)", animation: "ringOut 1.5s 0.5s infinite" }} />}
              <div style={{ width: 96, height: 96, borderRadius: "50%", background: "linear-gradient(135deg,rgba(255,140,0,0.18),rgba(255,69,0,0.1))", border: "2px solid rgba(255,140,0,0.28)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 42 }}>🤖</div>
            </div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 17, marginBottom: 4 }}>AI Sales Agent</div>
            <div style={{ color: callOn ? "#FF8A00" : "#333", fontSize: 13, marginBottom: 20, fontWeight: 600 }}>{callOn ? `● In call • ${fmt(secs)}` : "Tap to start demo call"}</div>
            {callOn && (
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 3, height: 44, marginBottom: 20 }}>
                {Array.from({ length: 18 }, (_, i) => (
                  <div key={i} style={{ width: 4, borderRadius: 2, background: "linear-gradient(to top,#FF8A00,#ffb347)", height: `${10 + Math.abs(Math.sin((wave + i * 20) * Math.PI / 180)) * 30}px`, transition: "height 0.05s" }} />
                ))}
              </div>
            )}
            <button onClick={() => setCallOn(p => !p)} style={{ width: 64, height: 64, borderRadius: "50%", background: callOn ? "#ef4444" : "#22c55e", border: "none", fontSize: 26, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", boxShadow: callOn ? "0 4px 20px rgba(239,68,68,0.45)" : "0 4px 20px rgba(34,197,94,0.45)" }}>
              {callOn ? "✕" : "📞"}
            </button>
            {callOn && (
              <div style={{ marginTop: 18, background: "rgba(255,140,0,0.07)", border: "1px solid rgba(255,140,0,0.18)", borderRadius: 12, padding: "12px 14px", textAlign: "left" }}>
                <div style={{ color: "#FF8A00", fontSize: 11, fontWeight: 700, marginBottom: 5 }}>LIVE TRANSCRIPT</div>
                <div style={{ color: "#CBD5E1", fontSize: 12, lineHeight: 1.6 }}>"Hi, this is Emma from Embedease. I am calling about your inquiry for AI automation. Do you have 2 minutes?"</div>
              </div>
            )}
          </div>
        </div>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,140,0,0.08)", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>AI VOICE AGENTS</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(26px,3.5vw,46px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 18 }}>
            AI That Calls Leads<br /><span style={{ color: "#FF8A00" }}>Like a Human</span>
          </h2>
          <p style={{ color: "#CBD5E1", fontSize: 16, lineHeight: 1.75, marginBottom: 28 }}>
            Deploy AI voice agents that make outbound calls, qualify prospects, handle objections, and book meetings — without hiring a single SDR.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 32 }}>
            {[["80%","Calls automated"],["3x","More connections"],["24/7","Non-stop dialing"],["<2s","Response latency"]].map(([m,l]) => (
              <div key={l} style={{ background: "#0B1220", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12, padding: "16px 18px" }}>
                <div style={{ color: "#FF8A00", fontWeight: 900, fontSize: 24, letterSpacing: "-0.02em" }}>{m}</div>
                <div style={{ color: "#CBD5E1", fontSize: 13 }}>{l}</div>
              </div>
            ))}
          </div>
          <button onClick={onStart} style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 700, fontSize: 14, padding: "13px 28px", borderRadius: 12, border: "none", cursor: "pointer", fontFamily: "inherit" }}>Get AI Calling Agents →</button>
        </div>
      </div>
    </section>
  );
}

function Industries({ onStart }) {
  const list = [
    { icon: "🏥", name: "Healthcare", color: "#ef4444", items: ["Patient Appointments","Symptom Pre-screening","24/7 AI Helpline","Doctor Availability"] },
    { icon: "🎓", name: "Education", color: "#f59e0b", items: ["Student Counseling","Course Inquiries","Fee Collection","Exam Reminders"] },
    { icon: "💪", name: "Fitness & Gyms", color: "#22c55e", items: ["Membership Renewals","Class Scheduling","PT Bookings","Diet Plan Delivery"] },
    { icon: "🏠", name: "Real Estate", color: "#3b82f6", items: ["Property Tours","Site Visit Booking","Lead Qualification","Brochure Delivery"] },
    { icon: "🚗", name: "Automotive", color: "#8b5cf6", items: ["Test Drive Booking","Service Reminders","EMI Queries","Exchange Requests"] },
    { icon: "🍽️", name: "Restaurants", color: "#f97316", items: ["Table Reservations","Menu Enquiries","Order Updates","Feedback Collection"] },
    { icon: "💆", name: "Beauty & Wellness", color: "#ec4899", items: ["Appointment Booking","Package Inquiries","Staff Availability","Loyalty Rewards"] },
    { icon: "🛍️", name: "Retail & D2C", color: "#06b6d4", items: ["Product Queries","Order Tracking","Returns & Refunds","Upsell Campaigns"] },
  ];
  return (
    <section id="industries" style={{ background: "#0B1220", padding: "96px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,140,0,0.08)", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>INDUSTRIES WE SERVE</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(28px,4vw,52px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 14 }}>
            Built for <span style={{ color: "#FF8A00" }}>Every Industry</span>
          </h2>
          <p style={{ color: "#CBD5E1", fontSize: 17 }}>Pre-built AI automation flows for the most common business verticals.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }} className="industries-grid">
          {list.map(ind => (
            <div key={ind.name} style={{ background: "#050816", border: `1px solid ${ind.color}18`, borderRadius: 16, padding: "22px 18px", cursor: "pointer", transition: "all 0.25s" }}
              onMouseOver={e => { e.currentTarget.style.border = `1px solid ${ind.color}45`; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "#0d1018"; }}
              onMouseOut={e => { e.currentTarget.style.border = `1px solid ${ind.color}18`; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = "#080a10"; }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{ind.icon}</div>
              <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 10 }}>{ind.name}</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                {ind.items.map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: 7, color: "#CBD5E1", fontSize: 12 }}>
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: ind.color, flexShrink: 0, opacity: 0.75 }} />{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const [active, setActive] = useState(0);
  const steps = [
    { icon: "👤", label: "Lead Arrives", desc: "Via WhatsApp, website widget, Instagram DM, or inbound call", color: "#FF8A00" },
    { icon: "🤖", label: "AI Qualifies", desc: "Asks targeted questions to score and qualify the lead automatically", color: "#f59e0b" },
    { icon: "💾", label: "Saves to CRM", desc: "Auto-syncs to Google Sheets, HubSpot, Salesforce, or Zoho", color: "#22c55e" },
    { icon: "📅", label: "Books Meeting", desc: "Checks availability and schedules a meeting without human intervention", color: "#3b82f6" },
    { icon: "🔔", label: "Sends Reminder", desc: "Automated SMS, WhatsApp, and email reminders before the meeting", color: "#8b5cf6" },
    { icon: "♻️", label: "AI Follow-up", desc: "Nurture sequences kick in automatically if no conversion yet", color: "#ec4899" },
  ];
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % steps.length), 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <section style={{ background: "#050816", padding: "96px 24px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,140,0,0.08)", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>WORKFLOW ENGINE</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(26px,4vw,50px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1 }}>
            From First Contact to <span style={{ color: "#FF8A00" }}>Closed Deal — Automated</span>
          </h2>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", position: "relative", marginBottom: 40, overflowX: "auto", paddingBottom: 8 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative", minWidth: 90 }}>
              {i < steps.length - 1 && <div style={{ position: "absolute", top: 21, left: "50%", width: "100%", height: 2, background: active > i ? s.color : "rgba(255,255,255,0.05)", transition: "background 0.5s", zIndex: 0 }} />}
              <button onClick={() => setActive(i)} style={{ width: 44, height: 44, borderRadius: "50%", border: `2px solid ${active >= i ? s.color : "rgba(255,255,255,0.08)"}`, background: active === i ? `${s.color}20` : "rgba(255,255,255,0.02)", fontSize: 20, cursor: "pointer", position: "relative", zIndex: 1, transition: "all 0.3s", transform: active === i ? "scale(1.2)" : "scale(1)", boxShadow: active === i ? `0 0 18px ${s.color}40` : "none", fontFamily: "inherit" }}>
                {s.icon}
              </button>
              <div style={{ marginTop: 10, color: active >= i ? "#ddd" : "#333", fontSize: 11, fontWeight: 600, textAlign: "center", maxWidth: 76 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div style={{ background: "#0B1220", border: `1px solid ${steps[active].color}28`, borderRadius: 20, padding: "28px 32px", textAlign: "center", maxWidth: 440, margin: "0 auto" }}>
          <div style={{ fontSize: 46, marginBottom: 12 }}>{steps[active].icon}</div>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, marginBottom: 8 }}>{steps[active].label}</div>
          <div style={{ color: "#CBD5E1", fontSize: 15 }}>{steps[active].desc}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 18 }}>
            {steps.map((_, i) => <div key={i} style={{ height: 3, borderRadius: 2, width: i === active ? 24 : 6, background: i === active ? steps[active].color : "rgba(255,255,255,0.08)", transition: "all 0.3s" }} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [secRef, secVisible] = useLazyVisible();
  const t = [
    { name: "Rahul Sharma", role: "Founder, HealthFirst Clinics", av: "RS", color: "#ef4444", quote: "Embedease cut our patient response time by 92%. Our receptionist handles only complex cases — the AI runs everything else.", metric: "92% faster response" },
    { name: "Priya Nair", role: "Marketing Head, EduPrime", av: "PN", color: "#f59e0b", quote: "We generated 4x more qualified leads in the first month. The WhatsApp automation alone pays for the platform ten times over.", metric: "4x more leads" },
    { name: "Arjun Mehta", role: "CEO, LuxeRealty", av: "AM", color: "#3b82f6", quote: "AI calling agents handle 80% of our property inquiry calls. My team only steps in when a lead is fully qualified and visit-ready.", metric: "80% calls automated" },
    { name: "Sneha Gupta", role: "Director, FitLife Gyms", av: "SG", color: "#22c55e", quote: "Membership renewals, class bookings, diet queries — all handled by the AI bot. We saw a 65% drop in missed renewals.", metric: "65% fewer missed renewals" },
    { name: "Vikram Patel", role: "Owner, Spice Garden", av: "VP", color: "#f97316", quote: "Table reservations, menu queries, order updates fully automated. Our staff focuses on cooking great food, not answering phones.", metric: "300+ bookings/month" },
    { name: "Kavya Reddy", role: "CMO, GlowBeauty", av: "KR", color: "#ec4899", quote: "AI appointment booking and loyalty automation increased our repeat customer rate by 38% in just 6 weeks. Game-changing.", metric: "38% more repeat customers" },
  ];
  return (
    <section style={{ background: "#0B1220", padding: "96px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,140,0,0.08)", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>CUSTOMER STORIES</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(26px,4vw,50px)", fontWeight: 900, letterSpacing: "-0.04em" }}>Businesses That <span style={{ color: "#FF8A00" }}>Scale with AI</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="features-grid">
          {t.map(item => (
            <div key={item.name} style={{ background: "#050816", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 18, padding: 24, transition: "all 0.25s" }}
              onMouseOver={e => { e.currentTarget.style.border = "1px solid rgba(255,140,0,0.18)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseOut={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: item.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 13 }}>{item.av}</div>
                <div><div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{item.name}</div><div style={{ color: "#9CA3AF", fontSize: 12 }}>{item.role}</div></div>
              </div>
              <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>{"★★★★★".split("").map((s,i) => <span key={i} style={{ color: "#f59e0b", fontSize: 14 }}>{s}</span>)}</div>
              <p style={{ color: "#CBD5E1", fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>"{item.quote}"</p>
              <div style={{ display: "inline-flex", background: "rgba(255,140,0,0.08)", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 100, padding: "4px 12px" }}>
                <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700 }}>{item.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing({ onStart, onDemo }) {
  const [annual, setAnnual] = useState(false);
  const plans = [
    { name: "Starter", p: { m: 2999, a: 1999 }, desc: "For small businesses getting started.", features: ["1 AI Chatbot","WhatsApp Automation (Basic)","500 Conversations/mo","Google Sheets Integration","Basic Analytics","Email Support"], cta: "Start Free Trial", action: onStart, hl: false },
    { name: "Growth", p: { m: 7999, a: 5999 }, desc: "For growing teams that need full AI power.", badge: "Most Popular", features: ["5 Chatbots + 1 Voice Agent","WhatsApp + Instagram + Facebook","5,000 Conversations/mo","CRM + Google Sheets","AI Appointment Booking","Advanced Analytics","Priority Support","20 Workflow Automations"], cta: "Start Free Trial", action: onStart, hl: true },
    { name: "Enterprise", p: null, desc: "Custom AI infrastructure for large orgs.", features: ["Unlimited Agents & Chatbots","All Integrations","Unlimited Conversations","Custom CRM & ERP","Dedicated Voice Numbers","White-label Options","Custom Workflow Builder","Dedicated Account Manager","24/7 SLA Support"], cta: "Contact Sales", action: onDemo, hl: false },
  ];
  return (
    <section id="pricing" style={{ background: "#050816", padding: "96px 24px" }}>
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,140,0,0.08)", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 100, padding: "6px 16px", marginBottom: 20 }}>
            <span style={{ color: "#FF8A00", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>PRICING</span>
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(28px,4vw,52px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 20 }}>
            Simple, <span style={{ color: "#FF8A00" }}>Transparent Pricing</span>
          </h2>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <span style={{ color: !annual ? "#fff" : "#333", fontSize: 14, fontWeight: 600 }}>Monthly</span>
            <button onClick={() => setAnnual(p => !p)} style={{ width: 48, height: 26, borderRadius: 13, background: annual ? "#FF8A00" : "rgba(255,255,255,0.08)", border: "none", cursor: "pointer", position: "relative", transition: "background 0.3s" }}>
              <div style={{ position: "absolute", top: 3, left: annual ? 25 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left 0.3s" }} />
            </button>
            <span style={{ color: annual ? "#fff" : "#333", fontSize: 14, fontWeight: 600 }}>Annual <span style={{ color: "#22c55e", fontSize: 11, fontWeight: 800 }}>SAVE 25%</span></span>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="pricing-grid">
          {plans.map(plan => (
            <div key={plan.name} style={{ background: plan.hl ? "rgba(255,140,0,0.05)" : "#0d1018", border: plan.hl ? "1px solid rgba(255,140,0,0.38)" : "1px solid rgba(255,255,255,0.05)", borderRadius: 20, padding: "32px 26px", position: "relative", boxShadow: plan.hl ? "0 0 48px rgba(255,140,0,0.07)" : "none" }}>
              {plan.badge && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontSize: 11, fontWeight: 800, padding: "5px 16px", borderRadius: 100, whiteSpace: "nowrap" }}>{plan.badge}</div>}
              <h3 style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 6 }}>{plan.name}</h3>
              <p style={{ color: "#CBD5E1", fontSize: 13, marginBottom: 18 }}>{plan.desc}</p>
              <div style={{ marginBottom: 22 }}>
                {plan.p ? (<><span style={{ color: "#fff", fontWeight: 900, fontSize: 38, letterSpacing: "-0.03em" }}>₹{(annual ? plan.p.a : plan.p.m).toLocaleString()}</span><span style={{ color: "#CBD5E1", fontSize: 14 }}>/month</span>{annual && <div style={{ color: "#22c55e", fontSize: 12, fontWeight: 700, marginTop: 3 }}>Billed annually</div>}</>) : <div style={{ color: "#FF8A00", fontWeight: 900, fontSize: 34 }}>Custom</div>}
              </div>
              <button onClick={plan.action} style={{ width: "100%", padding: "13px", borderRadius: 12, fontWeight: 800, fontSize: 14, cursor: "pointer", border: plan.hl ? "none" : "1px solid rgba(255,255,255,0.08)", background: plan.hl ? "linear-gradient(135deg,#FF8A00,#ff4500)" : "rgba(255,255,255,0.04)", color: plan.hl ? "#fff" : "#bbb", marginBottom: 22, boxShadow: plan.hl ? "0 4px 18px rgba(255,140,0,0.28)" : "none", fontFamily: "inherit" }}>
                {plan.cta} →
              </button>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                {plan.features.map(f => <li key={f} style={{ display: "flex", alignItems: "center", gap: 8, color: "#E5E7EB", fontSize: 13 }}><span style={{ color: "#FF8A00", fontSize: 12, flexShrink: 0 }}>✓</span>{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "How quickly can I get started?", a: "You can have your first AI chatbot live in under 5 minutes. Our onboarding wizard guides you through connecting WhatsApp, your website, or CRM in just a few clicks — no technical knowledge required." },
    { q: "Do I need a credit card to start?", a: "No. Start your 14-day free trial without any credit card. Explore all features risk-free, and only upgrade when you are ready." },
    { q: "What platforms does Embedease integrate with?", a: "Embedease integrates with WhatsApp Business, Instagram, Facebook Messenger, websites, Google Sheets, HubSpot, Salesforce, Zoho CRM, Zapier, Make, and 100+ more via webhooks and APIs." },
    { q: "Can the AI voice agent sound like a real human?", a: "Yes. Our AI voice agents use advanced neural TTS with natural intonation, pauses, and conversational flow. Most callers cannot distinguish them from human agents." },
    { q: "Is my data secure?", a: "All data is encrypted in transit and at rest. We follow enterprise-grade security practices and your leads and conversation data never leave your account." },
    { q: "Can I customize the AI chatbot's personality?", a: "Fully. You can define your bot's name, tone, language, and knowledge base. Train it on your FAQs, pricing, and processes for highly accurate, on-brand responses." },
    { q: "Do you offer 24/7 support?", a: "Yes — 24/7 AI-powered support is available on all plans. Growth and Enterprise plans include priority human support with dedicated account managers available around the clock." },
  ];
  return (
    <section id="faq" style={{ background: "#0B1220", padding: "96px 24px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <h2 style={{ color: "#fff", fontSize: "clamp(26px,4vw,48px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.1 }}>
            Frequently Asked <span style={{ color: "#FF8A00" }}>Questions</span>
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {faqs.map((f, i) => (
            <div key={i} style={{ background: "#050816", border: `1px solid ${open === i ? "rgba(255,140,0,0.28)" : "rgba(255,255,255,0.05)"}`, borderRadius: 13, overflow: "hidden", transition: "border 0.2s" }}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", textAlign: "left", padding: "17px 22px", background: "none", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, fontFamily: "inherit" }}>
                <span style={{ color: "#FFFFFF", fontWeight: 600, fontSize: 15 }}>{f.q}</span>
                <span style={{ color: "#FF8A00", fontSize: 22, transition: "transform 0.3s", transform: open === i ? "rotate(45deg)" : "none", flexShrink: 0, lineHeight: 1 }}>+</span>
              </button>
              {open === i && <div style={{ padding: "0 22px 18px" }}><p style={{ color: "#CBD5E1", fontSize: 14, lineHeight: 1.8, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onStart, onDemo, onContact }) {
  return (
    <section style={{ background: "#050816", padding: "100px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 50%,rgba(255,140,0,0.05),transparent)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 760, margin: "0 auto", position: "relative" }}>
        <h2 style={{ color: "#fff", fontSize: "clamp(32px,5vw,66px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.0, marginBottom: 18 }}>
          Ready to Automate<br /><span style={{ color: "#FF8A00" }}>Everything?</span>
        </h2>
        <p style={{ color: "#CBD5E1", fontSize: 18, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7 }}>
          Join 500+ businesses running on AI autopilot. Start free, scale fast, and let AI handle the heavy lifting.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}>
          <button onClick={onStart} style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", color: "#fff", fontWeight: 800, fontSize: 17, padding: "18px 40px", borderRadius: 16, border: "none", cursor: "pointer", boxShadow: "0 8px 36px rgba(255,140,0,0.32)", fontFamily: "inherit" }}>Start Free — No Card Required</button>
          <button onClick={onDemo} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontWeight: 700, fontSize: 17, padding: "18px 32px", borderRadius: 16, cursor: "pointer", fontFamily: "inherit" }}>Book a Demo</button>
        </div>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="mailto:shubhamshri.1011@gmail.com" style={{ color: "#FF8A00", fontSize: 14, textDecoration: "none", fontWeight: 600 }}>✉ shubhamshri.1011@gmail.com</a>
          <a href="tel:9425625642" style={{ color: "#FF8A00", fontSize: 14, textDecoration: "none", fontWeight: 600 }}>📞 9425625642</a>
          <button onClick={onContact} style={{ background: "none", border: "none", color: "#FF8A00", fontSize: 14, cursor: "pointer", fontWeight: 600, fontFamily: "inherit" }}>💬 Chat with Us</button>
        </div>
      </div>
    </section>
  );
}

function Footer({ onStart, onDemo }) {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer style={{ background: "#050816", borderTop: "1px solid rgba(255,140,0,0.07)", padding: "60px 24px 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 44 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#FF8A00,#FF5A00)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 16 }}>E</div>
              <span style={{ color: "#fff", fontWeight: 800, fontSize: 20, letterSpacing: "-0.03em" }}>Embed<span style={{ color: "#FF8A00" }}>ease</span></span>
            </div>
            <p style={{ color: "#9CA3AF", fontSize: 14, lineHeight: 1.7, maxWidth: 270, marginBottom: 18 }}>Complete AI automation ecosystem for modern businesses. Launch in minutes, scale infinitely.</p>
            <div style={{ display: "flex", gap: 8 }}>
              {[["𝕏","https://twitter.com"],["in","https://linkedin.com"],["▶","https://youtube.com"]].map(([ic,href]) => (
                <a key={ic} href={href} target="_blank" rel="noopener noreferrer" style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", color: "#9CA3AF", fontSize: 13, textDecoration: "none", transition: "all 0.2s" }}
                  onMouseOver={e => { e.currentTarget.style.color = "#FF8A00"; e.currentTarget.style.border = "1px solid rgba(255,140,0,0.3)"; }}
                  onMouseOut={e => { e.currentTarget.style.color = "#333"; e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)"; }}>
                  {ic}
                </a>
              ))}
            </div>
          </div>
          {[
            { title: "Product", links: [["AI Chatbots","features"],["AI Voice Agents","features"],["WhatsApp Automation","features"],["CRM Automation","features"],["Workflow Builder","features"],["Pricing","pricing"]] },
            { title: "Industries", links: [["Healthcare","industries"],["Real Estate","industries"],["Education","industries"],["Fitness & Gyms","industries"],["Restaurants","industries"],["Retail & D2C","industries"]] },
            { title: "Company", links: [["About",null],["Blog",null],["Case Studies",null],["Careers",null],["Contact",null]] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: "#fff", fontWeight: 700, fontSize: 13, marginBottom: 16, letterSpacing: "0.03em" }}>{col.title}</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(([label, id]) => (
                  <li key={label}>
                    <button onClick={() => id ? go(id) : null} style={{ background: "none", border: "none", color: "#9CA3AF", fontSize: 13, cursor: "pointer", padding: 0, transition: "color 0.2s", fontFamily: "inherit", textAlign: "left" }}
                      onMouseOver={e => e.currentTarget.style.color = "#FF8A00"} onMouseOut={e => e.currentTarget.style.color = "#9CA3AF"}>
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: 22, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ color: "#9CA3AF", fontSize: 13 }}>© 2026 Embedease. All rights reserved.</span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy","Terms of Service","Cookie Policy"].map(l => (
              <button key={l} style={{ background: "none", border: "none", color: "#9CA3AF", fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "color 0.2s" }}
                onMouseOver={e => e.currentTarget.style.color = "#FF8A00"} onMouseOut={e => e.currentTarget.style.color = "#9CA3AF"}>{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 2500); return () => clearTimeout(t); }, []);
  if (!show) return null;
  return (
    <a href="https://wa.me/919425625642?text=Hi%2C%20I%20am%20interested%20in%20Embedease%20AI%20Automation.%20Can%20you%20help%20me%20get%20started%3F" target="_blank" rel="noopener noreferrer"
      aria-label="Chat on WhatsApp" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 400, width: 54, height: 54, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, boxShadow: "0 6px 24px rgba(37,211,102,0.45)", textDecoration: "none", transition: "transform 0.2s" }}
      onMouseOver={e => e.currentTarget.style.transform = "scale(1.1)"}
      onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}>
      💬
    </a>
  );
}

function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ f: "ai", t: "Hi! I am the Embedease AI. How can I help you today?" }]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const responses = {
    pricing: "We have Starter (2999/mo), Growth (7999/mo), and Enterprise (custom). Annual plans save 25%!",
    whatsapp: "Our WhatsApp automation lets you auto-reply, capture leads, run broadcasts, and sync to your CRM — all in one dashboard.",
    demo: "Click 'Book Demo' at the top to schedule a free 30-minute walkthrough with our team.",
    trial: "Click 'Start Free' anywhere on the page. No credit card required — 14 days full access.",
    support: "We offer 24/7 AI support on all plans. Growth and Enterprise include priority human support.",
    feature: "We offer AI Chatbots, Voice Agents, WhatsApp Automation, CRM sync, Lead Generation, Appointment Booking, and more!",
    default: "Great question! Would you like to book a quick demo or start your free trial to get a full walkthrough?",
  };
  const send = () => {
    if (!input.trim()) return;
    const userMsg = { f: "user", t: input };
    setMsgs(p => [...p, userMsg]);
    setInput("");
    setTimeout(() => {
      const lower = input.toLowerCase();
      const key = ["pricing","whatsapp","demo","trial","support","feature"].find(k => lower.includes(k)) || "default";
      setMsgs(p => [...p, { f: "ai", t: responses[key] }]);
    }, 700);
  };
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);
  return (
    <div style={{ position: "fixed", bottom: 88, right: 24, zIndex: 400 }}>
      <button aria-label="Toggle AI support chat" onClick={() => setOpen(p => !p)} style={{ width: 50, height: 50, borderRadius: "50%", background: "linear-gradient(135deg,#FF8A00,#FF5A00)", border: "none", cursor: "pointer", fontSize: 22, boxShadow: "0 4px 20px rgba(255,140,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {open ? "×" : "🤖"}
      </button>
      {open && (
        <div style={{ position: "absolute", bottom: 64, right: 0, width: 308, background: "#0B1220", border: "1px solid rgba(255,140,0,0.2)", borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,0,0,0.6)" }}>
          <div style={{ background: "linear-gradient(135deg,#FF8A00,#FF5A00)", padding: "14px 18px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🤖</span>
            <div><div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Embedease AI</div><div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11 }}>24/7 Support</div></div>
          </div>
          <div style={{ padding: 12, maxHeight: 220, overflowY: "auto", display: "flex", flexDirection: "column", gap: 9 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.f === "user" ? "flex-end" : "flex-start" }}>
                <div style={{ maxWidth: "85%", background: m.f === "user" ? "linear-gradient(135deg,#FF8A00,#FF5A00)" : "rgba(255,255,255,0.06)", border: m.f === "ai" ? "1px solid rgba(255,255,255,0.06)" : "none", borderRadius: m.f === "user" ? "13px 13px 3px 13px" : "13px 13px 13px 3px", padding: "9px 12px", color: "#fff", fontSize: 12, lineHeight: 1.55 }}>{m.t}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "10px 12px", display: "flex", gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Ask anything..." style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "8px 12px", color: "#fff", fontSize: 12, outline: "none", fontFamily: "inherit" }} />
            <button onClick={send} style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#FF8A00,#FF5A00)", border: "none", cursor: "pointer", color: "#fff", fontSize: 14, flexShrink: 0 }}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [showStart, setShowStart] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [showContact, setShowContact] = useState(false);
  return (
    <div style={{ minHeight: "100vh", background: "#050816", overflowX: "hidden", fontFamily: "'Sora', 'DM Sans', system-ui, sans-serif" }}>
      <SEOMeta />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        body{background:#050816;color:#fff;}
        ::-webkit-scrollbar{width:3px;}
        ::-webkit-scrollbar-track{background:#050816;}
        ::-webkit-scrollbar-thumb{background:#FF8A00;border-radius:2px;}
        @keyframes pulseDot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(1.5)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes ringOut{0%{transform:scale(1);opacity:1}100%{transform:scale(1.7);opacity:0}}
        @keyframes slideIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{
          outline:2px solid #FF8A00!important;outline-offset:2px!important;
          box-shadow:0 0 0 4px rgba(255,138,0,0.15)!important;
        }
        button{transition:transform 0.2s ease,box-shadow 0.2s ease,opacity 0.2s ease;}
        button:active{transform:scale(0.97)!important;}
        input,textarea{transition:border-color 0.2s ease,box-shadow 0.2s ease;}
        input:focus,textarea:focus{border-color:#FF8A00!important;box-shadow:0 0 0 3px rgba(255,138,0,0.12)!important;}
        ::selection{background:rgba(255,138,0,0.3);color:#fff;}
        @media(max-width:860px){
          .modal-scroll{max-height:85vh;overflow-y:auto;}
        }
        input::placeholder,textarea::placeholder{color:#94A3B8;}
        input[type=date]::-webkit-calendar-picker-indicator{filter:invert(0.4);}
        html{overflow-x:hidden;}
        *{max-width:100%;}
        img,video,canvas,svg{max-width:100%;display:block;}
        @media(prefers-reduced-motion:reduce){
          *{animation-duration:0.01ms!important;animation-iteration-count:1!important;transition-duration:0.01ms!important;}
        }
        @media(max-width:1024px){
          .features-grid{grid-template-columns:repeat(2,1fr)!important;}
          .testimonials-grid{grid-template-columns:repeat(2,1fr)!important;}
          .industries-grid{grid-template-columns:repeat(3,1fr)!important;}
        }
        @media(max-width:860px){
          .hero-grid,.two-col-grid{grid-template-columns:1fr!important;gap:32px!important;}
          .features-grid,.pricing-grid,.testimonials-grid{grid-template-columns:1fr!important;}
          .industries-grid{grid-template-columns:repeat(2,1fr)!important;}
          .stats-grid{grid-template-columns:repeat(2,1fr)!important;}
          .footer-grid{grid-template-columns:1fr 1fr!important;gap:24px!important;}
          .hide-mobile{display:none!important;}
          .show-mobile{display:block!important;}
          section{padding-left:16px!important;padding-right:16px!important;}
        }
        @media(min-width:861px){.show-mobile{display:none!important;}}
        @media(max-width:640px){
          .industries-grid{grid-template-columns:repeat(2,1fr)!important;}
          .footer-grid{grid-template-columns:1fr!important;}
          .stats-grid{grid-template-columns:repeat(2,1fr)!important;}
        }
        @media(max-width:390px){
          .industries-grid{grid-template-columns:1fr!important;}
          .stats-grid{grid-template-columns:1fr 1fr!important;}
        }
      `}</style>
      <Nav onStart={() => setShowStart(true)} onDemo={() => setShowDemo(true)} />
      <main role="main">
        <Hero onStart={() => setShowStart(true)} onDemo={() => setShowDemo(true)} />
        <Stats />
        <Features onStart={() => setShowStart(true)} />
        <WhatsAppSection onStart={() => setShowStart(true)} />
        <CallingSection onStart={() => setShowStart(true)} />
        <Industries onStart={() => setShowStart(true)} />
        <Workflow />
        <Testimonials />
        <Pricing onStart={() => setShowStart(true)} onDemo={() => setShowDemo(true)} />
        <FAQ />
        <FinalCTA onStart={() => setShowStart(true)} onDemo={() => setShowDemo(true)} onContact={() => setShowContact(true)} />
      </main>
      <Footer onStart={() => setShowStart(true)} onDemo={() => setShowDemo(true)} />
      <WhatsAppFloat />
      <SupportWidget />
      <StartFreeModal open={showStart} onClose={() => setShowStart(false)} />
      <DemoModal open={showDemo} onClose={() => setShowDemo(false)} />
      <ContactModal open={showContact} onClose={() => setShowContact(false)} />
    </div>
  );
}
