import { useState, useEffect, useRef } from 'react'
import { Bell, BellRing, Send, Coins, Tag, Network, Gem, Hash, Copy, Check, Sprout, Rocket, Compass, Sparkles, X, Menu } from 'lucide-react'
import { SETTINGS } from './settings.js'

const MASCOT = '/nibo-mascot.jpg'
const ICONS = { 'bell': Bell, 'bell-ring': BellRing, 'send': Send, 'coins': Coins, 'tag': Tag, 'network': Network, 'gem': Gem, 'hash': Hash, 'copy': Copy, 'check': Check, 'sprout': Sprout, 'rocket': Rocket, 'compass': Compass, 'sparkles': Sparkles, 'x': X, 'menu': Menu }
function Icon({ n, size = 22, cls = '' }) {
  const C = ICONS[n]
  return <span className={'inline-flex ' + cls}>{C && <C size={size} aria-hidden="true" />}</span>
}

const XLogo=({size=22})=><svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
const TgLogo=({size=22})=><svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>;
function getTarget(){
  if(SETTINGS.launchTarget) return new Date(SETTINGS.launchTarget).getTime();
  try{const s=localStorage.getItem(SETTINGS.storageKey);if(s&&!isNaN(+s))return +s;}catch(e){}
  const t=Date.now()+SETTINGS.launchHours*3600e3;
  try{localStorage.setItem(SETTINGS.storageKey,String(t))}catch(e){}
  return t;
}
function confetti(){
  const c=["#ffc83d","#a855f7","#22d3ee","#f0abfc"];
  for(let i=0;i<70;i++){const d=document.createElement("div");d.className="conf";
    d.style.left=Math.random()*100+"vw";d.style.background=c[i%4];d.style.animationDelay=Math.random()*1.5+"s";
    document.body.appendChild(d);setTimeout(()=>d.remove(),5500);}
}
function useCountdown(){
  const [target]=useState(getTarget);
  const [left,setLeft]=useState(Math.max(0,target-Date.now()));
  useEffect(()=>{const id=setInterval(()=>setLeft(Math.max(0,target-Date.now())),1000);return()=>clearInterval(id)},[target]);
  return left;
}
const pad=n=>String(n).padStart(2,"0");

function Countdown({left}){
  const done=left<=0, s=Math.floor(left/1000);
  const units=[["Days",Math.floor(s/86400)],["Hours",Math.floor(s%86400/3600)],["Minutes",Math.floor(s%3600/60)],["Seconds",s%60]];
  const fired=useRef(false);
  useEffect(()=>{if(done&&!fired.current){fired.current=true;confetti()}},[done]);
  return (
    <div className="glow p-4 sm:p-6" id="countdown">
      <p className="disp text-center text-2xl sm:text-3xl gold">🚀 THE BIG NIBO LAUNCH IS COMING!</p>
      {done ? (
        <p className="disp pop text-center text-4xl sm:text-6xl gold py-6">NIBO LAUNCH IS HERE!</p>
      ):(
        <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-4" role="timer" aria-live="off">
          {units.map(([l,v])=>(
            <div key={l} className="glow unit" style={{borderColor:"#22d3ee88"}}>
              <div className="num">{pad(v)}</div>
              <div className="text-xs sm:text-base font-bold text-violet-200">{l}</div>
            </div>))}
        </div>)}
      <p className="text-center mt-3 text-violet-100 font-semibold">Something legendary is coming. Get ready!</p>
    </div>);
}

function Nav(){
  const [o,setO]=useState(false);
  const links=[["Home","top"],["Countdown","countdown"],["Community","community"],["Notify","notify"],["Token","token"],["Roadmap","roadmap"]];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0418]/70 border-b border-violet-500/40" style={{paddingTop:"env(safe-area-inset-top,0px)"}}>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-2">
        <a href="#top" className="flex items-center gap-2"><span className="disp text-3xl gold">NIBO</span><span className="hidden sm:block text-xs italic font-bold text-violet-200 -mb-1">The Little Legend</span></a>
        <nav className="hidden md:flex gap-6 font-bold">{links.map(([l,id])=><a key={id} href={"#"+id} className="hover:text-[color:var(--gold)] transition">{l}</a>)}</nav>
        <a href="#notify" className="btn b1 !py-2 hidden md:inline-flex"><Icon n="bell" size={18}/>Stay Tuned</a>
        <button className="md:hidden p-2" aria-label="Menu" aria-expanded={o} onClick={()=>setO(!o)}><Icon n={o?"x":"menu"} size={28}/></button>
      </div>
      {o&&<nav className="md:hidden px-4 pb-4 grid gap-1 font-bold">{links.map(([l,id])=><a key={id} href={"#"+id} onClick={()=>setO(false)} className="glow !rounded-xl px-4 py-2">{l}</a>)}</nav>}
    </header>);
}

function SocialBtn({url,label,Logo,cls=""}){
  return url
    ? <a href={url} target="_blank" rel="noopener noreferrer" className={"btn b1 "+cls}><Logo size={22}/>{label}</a>
    : <button disabled className={"btn b2 "+cls}><Logo size={22}/>{label} – Coming Soon</button>;
}
function Social(){
  const {x,telegram}=SETTINGS.socials;
  return (
    <section id="community" className="max-w-4xl mx-auto px-4 py-10">
      <div className="glow p-6 sm:p-8 text-center" style={{boxShadow:"0 0 50px #a855f799,inset 0 0 30px #a855f733"}}>
        <h2 className="disp text-3xl sm:text-5xl gold">{SETTINGS.announceTitle}</h2>
        <p className="mt-2 text-lg sm:text-xl text-violet-100 font-semibold">{SETTINGS.announceText}</p>
        <div className="flex flex-wrap gap-3 justify-center mt-6">
          <SocialBtn url={x} label="Follow us on X" Logo={XLogo} cls="text-lg"/>
          <SocialBtn url={telegram} label="Join our Telegram" Logo={TgLogo} cls="text-lg"/>
        </div>
      </div>
    </section>);
}

function Notify(){
  const [email,setEmail]=useState(""),[ok,setOk]=useState(false),[msg,setMsg]=useState(""),[err,setErr]=useState("");
  const submit=async()=>{
    setErr("");
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setErr("Enter a valid email address.");
    if(!ok) return setErr("Please tick the consent box to continue.");
    if(SETTINGS.notifyEndpoint){
      try{const r=await fetch(SETTINGS.notifyEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});
        if(!r.ok) throw 0; setMsg("You're subscribed. We'll email you launch updates.");}
      catch(e){return setErr("Couldn't subscribe right now. Please try again later.");}
    } else {
      try{const k="nibo_subs",a=JSON.parse(localStorage.getItem(k)||"[]");a.push(email);localStorage.setItem(k,JSON.stringify(a));}catch(e){}
      setMsg("Thanks! Your email is saved on this device only. No email service is connected yet, so no notifications will be sent until the team connects one.");
    }
    setEmail("");
  };
  return (
    <section id="notify" className="max-w-3xl mx-auto px-4 py-10">
      <div className="glow p-6 sm:p-8">
        <h2 className="disp text-3xl sm:text-4xl gold text-center">🚀 DON'T MISS THE NIBO LAUNCH!</h2>
        {msg ? <p className="mt-5 p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/60 text-emerald-100 font-semibold" role="status">✅ {msg}</p> : (
          <div className="mt-5 grid gap-3">
            <label className="font-bold" htmlFor="em">Email address</label>
            <input id="em" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-xl bg-[#0b0418] border-2 border-violet-500/60 px-4 py-3 text-lg"/>
            <label className="flex gap-3 items-start text-sm text-violet-200"><input type="checkbox" checked={ok} onChange={e=>setOk(e.target.checked)} className="mt-1 w-5 h-5 accent-fuchsia-500"/>I agree to receive NIBO launch updates by email. My address is used only for this and I can unsubscribe any time.</label>
            {err&&<p className="text-rose-300 font-semibold" role="alert">{err}</p>}
            <button onClick={submit} className="btn b1 text-xl"><Icon n="bell-ring"/>NOTIFY ME!</button>
          </div>)}
      </div>
    </section>);
}

function Token(){
  const [copied,setCopied]=useState(false);
  const ca=SETTINGS.contractAddress;
  const rows=[["Token Name","NIBO","coins"],["Symbol","NIBO","tag"],["Network","Solana","network"],["Total Supply","1,000,000,000","gem"],["Decimals","9","hash"]];
  const copy=()=>{if(!ca)return;try{navigator.clipboard.writeText(ca);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch(e){}};
  return (
    <section id="token" className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="disp text-4xl sm:text-5xl gold text-center mb-6">TOKEN INFO</h2>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {rows.map(([l,v,i])=>(
          <div key={l} className="glow p-4 text-center hover:-translate-y-1 transition">
            <Icon n={i} size={28} cls="text-cyan-300 mx-auto"/>
            <div className="text-sm text-violet-200 mt-1">{l}</div><div className="font-extrabold text-lg sm:text-xl break-words">{v}</div>
          </div>))}
      </div>
      <div className="glow p-4 mt-4 flex flex-col sm:flex-row items-center gap-3 justify-between">
        <div className="min-w-0"><div className="text-sm text-violet-200">Contract address</div><div className="font-mono break-all">{ca||"Coming Soon"}</div></div>
        <button onClick={copy} disabled={!ca} className="btn b2 shrink-0"><Icon n={copied?"check":"copy"} size={18}/>{copied?"Copied!":ca?"Copy Contract Address":"Copy Contract Address – Coming Soon"}</button>
      </div>
    </section>);
}

function Roadmap(){
  const ph=[["PHASE 1 – THE BEGINNING","sprout",["Website launch","Community preparation","Mascot and branding"]],
    ["PHASE 2 – THE LAUNCH","rocket",["Token deployment","Official social media launch","Community activities"]],
    ["PHASE 3 – THE JOURNEY","compass",["Community expansion","Marketing campaigns","Explore exchange and liquidity options"]]];
  return (
    <section id="roadmap" className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="disp text-4xl sm:text-5xl gold text-center">ROADMAP</h2>
      <p className="text-center text-violet-200 mb-6">Planned stages. Nothing here is marked complete until it is.</p>
      <div className="grid md:grid-cols-3 gap-4">
        {ph.map(([t,i,items])=>(
          <div key={t} className="glow p-6">
            <Icon n={i} size={34} cls="text-[color:var(--gold)]"/>
            <h3 className="disp text-2xl mt-2 text-cyan-200">{t}</h3>
            <ul className="mt-3 grid gap-2">{items.map(x=><li key={x} className="flex gap-2 items-start"><span className="mt-1 w-4 h-4 rounded-full border-2 border-violet-400 shrink-0"/>{x}</li>)}</ul>
          </div>))}
      </div>
    </section>);
}

function Ticker(){
  const m=[...SETTINGS.tickerMessages,...SETTINGS.tickerMessages];
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 overflow-hidden border-t-2 border-violet-500 bg-[#12062a]/95" style={{paddingBottom:"env(safe-area-inset-bottom,0px)",boxShadow:"0 -0 24px #a855f788"}}>
      <div className="tick py-2 font-extrabold">{[...m,...m].map((t,i)=><span key={i} className="px-8 whitespace-nowrap" style={{textShadow:"0 0 10px #22d3ee"}}>{t}</span>)}</div>
    </div>);
}

function App(){
  const left=useCountdown();
  return (<div id="top" className="pb-14">
    <Nav/>
    <main>
      <section className="max-w-6xl mx-auto px-4 pt-8 pb-4 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="disp gold text-[5.5rem] sm:text-[8rem] leading-none -rotate-2">NIBO</h1>
          <p className="disp text-3xl sm:text-5xl mt-2">SMALL GECKO. BIG DREAMS.</p>
          <p className="text-xl text-cyan-200 font-bold mt-1">Meet NIBO – The Little Legend on Solana.</p>
          <p className="mt-3 text-violet-100 text-lg max-w-lg">A purple gecko with a golden crown, shades on, and a royal mission: a meme coin built for fun and community. Strap in and watch the countdown.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="#token" className="btn b1 text-xl"><Icon n="sparkles"/>EXPLORE NIBO</a>
            <a href="#notify" className="btn b2 text-xl"><Icon n="bell"/>STAY TUNED</a>
          </div>
          <div className="flex flex-wrap gap-3 mt-3">
            <SocialBtn url={SETTINGS.socials.x} label="Follow us on X" Logo={XLogo}/>
            <SocialBtn url={SETTINGS.socials.telegram} label="Join our Telegram" Logo={TgLogo}/>
          </div>
        </div>
        <div className="relative order-first lg:order-none">
          <img src={MASCOT} alt="NIBO, a purple gecko wearing a golden crown and sunglasses, pointing at you" className="float mask w-full max-w-md mx-auto" width="640" height="748"/>
          <span className="rocket text-5xl right-6 top-6" aria-hidden="true">🚀</span>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 py-6"><Countdown left={left}/></section>
      <Social/>
      <Notify/>
      <Token/>
      <Roadmap/>
    </main>
    <footer className="max-w-4xl mx-auto px-4 py-10 text-center text-sm text-violet-300">
      <div className="disp text-3xl gold mb-2">NIBO</div>{SETTINGS.disclaimer}
    </footer>
    <Ticker/>
  </div>);
}

export default App
