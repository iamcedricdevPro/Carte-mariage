"use client";
import { useEffect, useState } from "react";

const date = new Date("2026-11-15T15:00:00");
function useCountdown(){const [now,setNow]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);const d=Math.max(0,date.getTime()-now);return {Jours:Math.floor(d/86400000),Heures:Math.floor(d/3600000)%24,Minutes:Math.floor(d/60000)%60,Secondes:Math.floor(d/1000)%60}}

export default function Home(){
 const [open,setOpen]=useState(false); const [opening,setOpening]=useState(false); const [answer,setAnswer]=useState(""); const countdown=useCountdown();
 const reveal=()=>{if(opening)return;setOpening(true);window.setTimeout(()=>setOpen(true),1400)};
 useEffect(()=>{if(!open)return;const items=document.querySelectorAll("[data-reveal]");const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target)}}),{threshold:.15,rootMargin:"0px 0px -8%"});items.forEach(item=>observer.observe(item));return()=>observer.disconnect()},[open]);
 if(!open)return <main className={`cover ${opening?"opening":""}`}><p className="caps">Vous êtes invités</p><button className="envelope" onClick={reveal} aria-label="Ouvrir l’invitation"><span className="letter">C <i>&amp;</i> A</span><span className="flap"/><span className="front"/><span className="seal">C<small>&amp;</small>A</span></button><button className="open" onClick={reveal}>Ouvrir l’invitation</button><p className="small-date">15 · 11 · 2026</p></main>;
 return <main>
  <header className="hero"><b>❦</b><p className="caps">Nous allons nous marier</p><h1>Christian<i>&amp;</i>Anna</h1><p className="date">Dimanche 15 novembre 2026</p><p className="lead">C’est avec une immense joie que nous vous invitons à célébrer notre union et à partager cette journée inoubliable à nos côtés.</p><a href="#story" aria-label="Continuer">⌄</a></header>
  <section data-reveal id="story" className="paper"><p className="kicker">Deux chemins, une promesse</p><h2>Notre plus beau chapitre commence</h2><div className="divider">✦</div><p className="bodycopy">Entourés de nos familles et de ceux qui nous sont chers, nous nous dirons « oui ». Votre présence rendra cette journée encore plus précieuse.</p></section>
  <section data-reveal className="sage"><p className="caps">Le grand jour approche</p><h2>Rendez-vous dans</h2><div className="countdown">{Object.entries(countdown).map(([k,v])=><div key={k}><strong>{String(v).padStart(2,"0")}</strong><span>{k}</span></div>)}</div></section>
  <section data-reveal className="paper"><p className="kicker">Le programme</p><h2>Une journée à célébrer ensemble</h2><div className="timeline"><article><time>15:00</time><em>♡</em><div><h3>La cérémonie</h3><p>Lieu à confirmer<br/>Tenue élégante souhaitée</p></div></article><article><time>17:30</time><em>◇</em><div><h3>Le cocktail</h3><p>Retrouvons-nous autour d’un verre et de quelques douceurs.</p></div></article><article><time>20:00</time><em>✦</em><div><h3>Le dîner &amp; la fête</h3><p>Place au dîner, aux émotions et à la piste de danse.</p></div></article></div></section>
  <section data-reveal className="place"><div><p className="kicker">Le lieu</p><h2>Une adresse pleine de charme</h2><p>Le lieu exact sera communiqué prochainement aux invités.</p><small>Carte de démonstration</small></div></section>
  <section data-reveal className="paper rsvp"><p className="kicker">Votre réponse</p><h2>Serez-vous des nôtres ?</h2><p className="bodycopy">Merci de nous répondre avant le 15 septembre 2026.</p><div className="answers"><button className={answer==="yes"?"chosen":""} onClick={()=>setAnswer("yes")}>Avec grand plaisir</button><button className={answer==="no"?"chosen":""} onClick={()=>setAnswer("no")}>Je ne pourrai pas venir</button></div>{answer&&<p className="notice">Merci ! Ceci est un aperçu : la réponse n’a pas été envoyée.</p>}</section>
  <footer data-reveal><strong>C <i>&amp;</i> A</strong><p>Nous avons hâte de vivre ce moment avec vous.</p><small>15 novembre 2026</small></footer>
 </main>
}
