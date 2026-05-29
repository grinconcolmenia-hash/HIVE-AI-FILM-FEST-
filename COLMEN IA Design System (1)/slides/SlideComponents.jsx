// COLMEN IA — Slide Components v3
// Tighter, more impactful layouts — no wasted space

// ── Logo mark top-left ────────────────────────────────────
function LogoMark({ light = false }) {
  return (
    <div style={{ position:"absolute", top:24, left:28, zIndex:10 }}>
      <img
        src={light ? "../assets/logos/logo-icon-black-green.png" : "../assets/logos/logo-icon-green.png"}
        alt="COLMEN IA"
        style={{ height:30, objectFit:"contain" }}
      />
    </div>
  );
}

// ── Footer caption ────────────────────────────────────────
function SlideCaption({ light = false }) {
  return (
    <div style={{
      position:"absolute", bottom:16,
      [light ? "right" : "left"]: 28,
      fontFamily:"Poppins,sans-serif", fontSize:10, fontWeight:600,
      letterSpacing:"0.14em", zIndex:10,
      color: light ? "rgba(21,23,22,0.22)" : "rgba(255,255,255,0.18)",
    }}>COLMEN IA</div>
  );
}

// ── Hexagon pattern ───────────────────────────────────────
function HexPattern({ opacity=0.07 }) {
  return <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0, backgroundImage:"url(../assets/Fondo PPT 2.png)", backgroundSize:"cover", backgroundPosition:"center", opacity }} />;
}

// ── Light slide blooms (blue top-right + green bottom-left) ──
function LightBlooms() {
  return <>
    <div style={{ position:"absolute", width:560,height:560,borderRadius:"50%", background:"radial-gradient(circle,rgba(15,59,254,0.16) 0%,transparent 65%)", top:-160,right:-80, pointerEvents:"none", zIndex:0 }} />
    <div style={{ position:"absolute", width:480,height:480,borderRadius:"50%", background:"radial-gradient(circle,rgba(18,242,128,0.20) 0%,transparent 65%)", bottom:-120,left:-60, pointerEvents:"none", zIndex:0 }} />
  </>;
}

// ── Dark bokeh blobs ──────────────────────────────────────
function DarkBokeh() {
  return <>
    <div style={{ position:"absolute", width:600,height:600,borderRadius:"50%", background:"radial-gradient(circle,rgba(18,242,128,0.15) 0%,transparent 65%)", top:-160,right:-100, pointerEvents:"none", zIndex:0 }} />
    <div style={{ position:"absolute", width:360,height:360,borderRadius:"50%", background:"radial-gradient(circle,rgba(15,59,254,0.11) 0%,transparent 65%)", bottom:-60,left:80, pointerEvents:"none", zIndex:0 }} />
  </>;
}

// ── Green pill tag ────────────────────────────────────────
function Tag({ children }) {
  return (
    <div style={{
      display:"inline-block", background:"rgba(18,242,128,0.15)",
      border:"1.5px solid #12f280", borderRadius:6,
      padding:"5px 16px", fontFamily:"Poppins,sans-serif",
      fontSize:12, color:"#12f280", fontWeight:700,
      letterSpacing:"0.07em", textTransform:"uppercase", marginBottom:20,
    }}>{children}</div>
  );
}

// ══════════════════════════════════════════════════════════
// SLIDE TYPES
// ══════════════════════════════════════════════════════════

// ── COVER SLIDE ───────────────────────────────────────────
// Full-bleed dark gradient, huge headline fills left 60%, right side accent
function TitleSlide({ title, subtitle, presenter, role, bg="dark-green" }) {
  const bgs = {
    "dark-green": "linear-gradient(140deg,#09562c 0%,#151716 100%)",
    "green-blue": "linear-gradient(140deg,#0f3bfe 0%,#12f280 55%,#09562c 100%)",
    "blue-green": "linear-gradient(140deg,#0f3bfe 0%,#12f280 100%)",
  };
  return (
    <div style={{ width:"100%",height:"100%", background:bgs[bg]||bgs["dark-green"], position:"relative", overflow:"hidden", display:"flex", fontFamily:"Poppins,sans-serif" }}>
      <HexPattern opacity={0.08} />
      <DarkBokeh />
      <LogoMark />
      <SlideCaption />

      {/* Left content — 62% width */}
      <div style={{ position:"relative", zIndex:1, width:"62%", display:"flex", flexDirection:"column", justifyContent:"center", padding:"60px 56px 60px 56px" }}>
        {subtitle && <Tag>{subtitle}</Tag>}
        <h1 style={{ fontFamily:"Anta,sans-serif", fontSize:58, color:"#fff", lineHeight:1.05, letterSpacing:"0.02em", textTransform:"uppercase", margin:"0 0 32px", textWrap:"pretty" }}>{title}</h1>
        {presenter && (
          <div style={{ borderTop:"1px solid rgba(18,242,128,0.3)", paddingTop:20 }}>
            <div style={{ fontFamily:"Poppins", fontWeight:700, fontSize:18, color:"#fff" }}>{presenter}</div>
            {role && <div style={{ fontSize:13, color:"rgba(255,255,255,0.45)", marginTop:3 }}>{role}</div>}
          </div>
        )}
      </div>

      {/* Right accent bar */}
      <div style={{ position:"absolute", right:0, top:0, width:"38%", height:"100%", background:"linear-gradient(180deg,rgba(18,242,128,0.08) 0%,rgba(9,86,44,0.25) 100%)", borderLeft:"1px solid rgba(18,242,128,0.12)", zIndex:1, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <img src="../assets/logos/logo-white.png" alt="COLMEN IA" style={{ height:44, opacity:0.35 }} />
      </div>
    </div>
  );
}

// ── SECTION OPENER ────────────────────────────────────────
// Massive Anta number behind title, full dark background
function SectionSlide({ number, title, description, bg="dark-green" }) {
  const bgs = {
    "dark-green": "linear-gradient(140deg,#09562c 0%,#151716 100%)",
    "neon-green": "linear-gradient(140deg,#12f280 0%,#09562c 100%)",
    "blue":       "linear-gradient(140deg,#0f3bfe 0%,#09562c 100%)",
    "blue-green": "linear-gradient(140deg,#0f3bfe 0%,#12f280 80%)",
  };
  const isDark = bg !== "neon-green";
  return (
    <div style={{ width:"100%",height:"100%", background:bgs[bg]||bgs["dark-green"], position:"relative", overflow:"hidden", display:"flex", alignItems:"center", padding:"0 64px" }}>
      <HexPattern opacity={0.09} />
      <DarkBokeh />
      <LogoMark light={!isDark} />
      <SlideCaption light={!isDark} />
      {/* Giant background number */}
      {number && <div style={{ position:"absolute", right:40, top:"50%", transform:"translateY(-50%)", fontFamily:"Anta,sans-serif", fontSize:320, color:"rgba(18,242,128,0.06)", lineHeight:1, letterSpacing:"0.02em", userSelect:"none", zIndex:0 }}>{String(number).padStart(2,"0")}</div>}
      <div style={{ position:"relative", zIndex:1, maxWidth:760 }}>
        <h2 style={{ fontFamily:"Anta,sans-serif", fontSize:76, color: isDark ? "#12f280" : "#151716", letterSpacing:"0.03em", lineHeight:1, textTransform:"uppercase", marginBottom:24 }}>{title}</h2>
        {description && <p style={{ fontFamily:"Poppins", fontSize:22, color: isDark ? "rgba(255,255,255,0.60)" : "rgba(21,23,22,0.65)", lineHeight:1.6, maxWidth:620 }}>{description}</p>}
      </div>
    </div>
  );
}

// ── CONTENT SLIDE ─────────────────────────────────────────
// Tight 2-zone layout: top 30% = headline block, bottom 70% = items grid
function ContentSlide({ title, bullets=[], light=true, accentTitle }) {
  return (
    <div style={{ width:"100%",height:"100%", background: light ? "#fff" : "linear-gradient(140deg,#151716 0%,#0e1a12 100%)", position:"relative", overflow:"hidden", display:"flex", flexDirection:"column" }}>
      {light ? <LightBlooms /> : <><HexPattern opacity={0.04} /><DarkBokeh /></>}
      <LogoMark light={light} />
      <SlideCaption light={light} />

      {/* Top headline band */}
      <div style={{ position:"relative", zIndex:1, padding:"44px 60px 28px", borderBottom:`1px solid ${light ? "rgba(9,86,44,0.10)" : "rgba(18,242,128,0.10)"}` }}>
        {accentTitle && <Tag>{accentTitle}</Tag>}
        <h2 style={{ fontFamily:"Anta,sans-serif", fontSize: bullets.length > 3 ? 44 : 52, color: light ? "#151716" : "#fff", letterSpacing:"0.03em", lineHeight:1, textTransform:"uppercase" }}>{title}</h2>
      </div>

      {/* Bullets grid */}
      <div style={{ position:"relative", zIndex:1, flex:1, display:"grid", gridTemplateColumns: bullets.length > 2 ? "1fr 1fr" : "1fr", gap:0 }}>
        {bullets.map((b, i) => (
          <div key={i} style={{
            padding:"20px 60px",
            borderRight: bullets.length > 2 && i % 2 === 0 ? `1px solid ${light ? "rgba(9,86,44,0.08)" : "rgba(18,242,128,0.08)"}` : "none",
            borderBottom: i < bullets.length - (bullets.length > 2 ? 2 : 1) ? `1px solid ${light ? "rgba(9,86,44,0.08)" : "rgba(18,242,128,0.08)"}` : "none",
            display:"flex", gap:16, alignItems:"flex-start",
          }}>
            <div style={{ width:7,height:7,borderRadius:"50%",background:"#12f280",marginTop:9,flexShrink:0,boxShadow:"0 0 8px rgba(18,242,128,0.6)" }} />
            <div>
              {typeof b === "object" ? <>
                <div style={{ fontFamily:"Poppins",fontWeight:700,fontSize:17,color:light?"#151716":"#fff",marginBottom:3 }}>{b.title}</div>
                <div style={{ fontFamily:"Poppins",fontSize:14,color:light?"rgba(21,23,22,0.58)":"rgba(255,255,255,0.50)",lineHeight:1.55 }}>{b.desc}</div>
              </> : (
                <div style={{ fontFamily:"Poppins",fontWeight:500,fontSize:18,color:light?"#151716":"#fff",lineHeight:1.4 }}>{b}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── DATA / METRICS SLIDE ──────────────────────────────────
// Metrics fill the full width in a horizontal band, giant Anta numbers
function DataSlide({ title, metrics=[], light=false }) {
  return (
    <div style={{ width:"100%",height:"100%", background: light ? "#fff" : "linear-gradient(140deg,#151716 0%,#09562c 100%)", position:"relative", overflow:"hidden", display:"flex", flexDirection:"column" }}>
      {light ? <LightBlooms /> : <><HexPattern opacity={0.06} /><DarkBokeh /></>}
      <LogoMark light={light} />
      <SlideCaption light={light} />

      {/* Title band */}
      <div style={{ position:"relative",zIndex:1,padding:"40px 60px 28px",borderBottom:`1px solid ${light?"rgba(9,86,44,0.10)":"rgba(18,242,128,0.10)"}` }}>
        <h2 style={{ fontFamily:"Anta,sans-serif",fontSize:48,color:light?"#151716":"#fff",letterSpacing:"0.03em",textTransform:"uppercase",lineHeight:1 }}>{title}</h2>
      </div>

      {/* Metrics — equal columns */}
      <div style={{ position:"relative",zIndex:1,flex:1,display:"grid",gridTemplateColumns:`repeat(${metrics.length},1fr)` }}>
        {metrics.map((m,i) => (
          <div key={i} style={{
            display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",
            padding:"24px 20px",
            borderRight: i < metrics.length-1 ? `1px solid ${light?"rgba(9,86,44,0.08)":"rgba(18,242,128,0.10)"}` : "none",
          }}>
            <div style={{ fontFamily:"Anta,sans-serif",fontSize:80,color:"#12f280",lineHeight:1,letterSpacing:"0.01em",textShadow:"0 0 40px rgba(18,242,128,0.35)" }}>{m.value}</div>
            <div style={{ fontFamily:"Poppins",fontWeight:700,fontSize:13,color:light?"#09562c":"rgba(255,255,255,0.55)",marginTop:10,letterSpacing:"0.07em",textTransform:"uppercase" }}>{m.label}</div>
            {m.desc && <div style={{ fontFamily:"Poppins",fontSize:12,color:light?"rgba(21,23,22,0.40)":"rgba(255,255,255,0.30)",marginTop:4 }}>{m.desc}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── TWO-COLUMN SLIDE ──────────────────────────────────────
function TwoColumnSlide({ title, leftTitle, leftItems=[], rightTitle, rightItems=[], light=true }) {
  const tc = light ? "#151716" : "#fff";
  return (
    <div style={{ width:"100%",height:"100%", background:light?"#fff":"linear-gradient(140deg,#151716 0%,#0e1a12 100%)", position:"relative",overflow:"hidden",display:"flex",flexDirection:"column" }}>
      {light ? <LightBlooms /> : <><HexPattern opacity={0.04} /><DarkBokeh /></>}
      <LogoMark light={light} />
      <SlideCaption light={light} />

      {/* Title band */}
      <div style={{ position:"relative",zIndex:1,padding:"40px 60px 24px",borderBottom:`1px solid ${light?"rgba(9,86,44,0.10)":"rgba(18,242,128,0.10)"}` }}>
        <h2 style={{ fontFamily:"Anta,sans-serif",fontSize:50,color:tc,letterSpacing:"0.03em",textTransform:"uppercase",lineHeight:1 }}>{title}</h2>
      </div>

      {/* Two columns */}
      <div style={{ position:"relative",zIndex:1,flex:1,display:"grid",gridTemplateColumns:"1fr 1fr" }}>
        {[{t:leftTitle,items:leftItems},{t:rightTitle,items:rightItems}].map((col,ci) => (
          <div key={ci} style={{ padding:"28px 60px", borderRight:ci===0?`1px solid ${light?"rgba(9,86,44,0.08)":"rgba(18,242,128,0.08)"}`:undefined }}>
            {col.t && <div style={{ fontFamily:"Poppins",fontWeight:700,fontSize:12,color:"#12f280",letterSpacing:"0.10em",textTransform:"uppercase",marginBottom:18,paddingBottom:10,borderBottom:"1px solid rgba(18,242,128,0.20)" }}>{col.t}</div>}
            <ul style={{ listStyle:"none",display:"flex",flexDirection:"column",gap:14 }}>
              {col.items.map((item,ii) => (
                <li key={ii} style={{ display:"flex",gap:12,alignItems:"flex-start" }}>
                  <div style={{ width:5,height:5,borderRadius:"50%",background:"#12f280",marginTop:9,flexShrink:0 }} />
                  <div style={{ fontFamily:"Poppins",fontSize:16,color:tc,lineHeight:1.45 }}>{item}</div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── METHODOLOGY SLIDE ─────────────────────────────────────
// 4 steps filling the full slide — numbered giant Anta + desc
function MethodologySlide({ title="METODOLOGÍA", steps=[] }) {
  return (
    <div style={{ width:"100%",height:"100%", background:"linear-gradient(140deg,#09562c 0%,#151716 100%)", position:"relative",overflow:"hidden",display:"flex",flexDirection:"column" }}>
      <HexPattern opacity={0.10} />
      <DarkBokeh />
      <LogoMark />
      <SlideCaption />

      {/* Title band */}
      <div style={{ position:"relative",zIndex:1,padding:"36px 60px 20px",borderBottom:"1px solid rgba(18,242,128,0.12)",textAlign:"center" }}>
        <h2 style={{ fontFamily:"Anta,sans-serif",fontSize:44,color:"#12f280",letterSpacing:"0.10em",textTransform:"uppercase",lineHeight:1 }}>{title}</h2>
      </div>

      {/* Steps row — fills remaining height */}
      <div style={{ position:"relative",zIndex:1,flex:1,display:"grid",gridTemplateColumns:"repeat(4,1fr)" }}>
        {steps.map((s,i) => (
          <div key={i} style={{
            padding:"28px 32px",
            borderRight:i<steps.length-1?"1px solid rgba(18,242,128,0.10)":undefined,
            display:"flex",flexDirection:"column",justifyContent:"space-between",
            background:i%2===0?"rgba(18,242,128,0.04)":"transparent",
            position:"relative",
          }}>
            <div style={{ fontFamily:"Anta,sans-serif",fontSize:100,color:"rgba(18,242,128,0.12)",lineHeight:1,letterSpacing:"0.02em" }}>{i+1}</div>
            <div>
              <div style={{ fontFamily:"Poppins",fontWeight:700,fontSize:17,color:"#12f280",marginBottom:8,lineHeight:1.2 }}>{s.title}</div>
              <div style={{ fontFamily:"Poppins",fontSize:14,color:"rgba(255,255,255,0.55)",lineHeight:1.55 }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── BIG QUOTE SLIDE ───────────────────────────────────────
// Quote fills the slide, outline highlight tag above
function BigQuoteSlide({ quote, source, highlight, bg="dark-green" }) {
  const bgs = {
    "dark-green":"linear-gradient(140deg,#151716 0%,#09562c 100%)",
    "green":     "linear-gradient(140deg,#09562c 0%,#12f280 100%)",
    "blue-green":"linear-gradient(140deg,#0f3bfe 0%,#12f280 80%)",
  };
  return (
    <div style={{ width:"100%",height:"100%", background:bgs[bg]||bgs["dark-green"], position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",justifyContent:"center",padding:"60px 72px" }}>
      <HexPattern opacity={0.07} />
      <DarkBokeh />
      <LogoMark />
      <SlideCaption />
      <div style={{ position:"relative",zIndex:1 }}>
        {highlight && <Tag>{highlight}</Tag>}
        <div style={{ fontFamily:"Georgia,serif",fontSize:140,color:"#12f280",opacity:0.20,lineHeight:0.7,marginBottom:8,userSelect:"none" }}>&ldquo;</div>
        <blockquote style={{ fontFamily:"Anta,sans-serif",fontSize:50,color:"#fff",lineHeight:1.15,fontWeight:400,textTransform:"uppercase",letterSpacing:"0.02em",maxWidth:980 }}>{quote}</blockquote>
        {source && <div style={{ fontFamily:"Poppins",fontSize:14,color:"rgba(255,255,255,0.35)",marginTop:28,fontWeight:600,letterSpacing:"0.08em" }}>— {source}</div>}
      </div>
    </div>
  );
}

// ── CONTACT SLIDE ─────────────────────────────────────────
// Full gradient + frosted glass card centered
function ContactSlide({ headline="¡CONTÁCTANOS!", name, phone, email }) {
  return (
    <div style={{ width:"100%",height:"100%", background:"linear-gradient(140deg,#0f3bfe 0%,#12f280 55%,#09562c 100%)", position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center" }}>
      <HexPattern opacity={0.09} />
      <div style={{ position:"absolute",width:480,height:480,borderRadius:"50%",background:"radial-gradient(circle,rgba(255,255,255,0.12) 0%,transparent 65%)",top:-80,left:-60,pointerEvents:"none" }} />
      <div style={{ position:"absolute",width:360,height:360,borderRadius:"50%",background:"radial-gradient(circle,rgba(255,255,255,0.10) 0%,transparent 65%)",bottom:-60,right:-20,pointerEvents:"none" }} />
      <LogoMark />
      <SlideCaption />
      <div style={{ position:"relative",zIndex:1,background:"rgba(255,255,255,0.13)",backdropFilter:"blur(24px)",border:"1.5px solid rgba(255,255,255,0.28)",borderRadius:20,padding:"52px 80px",textAlign:"center",minWidth:560 }}>
        <div style={{ fontFamily:"Anta,sans-serif",fontSize:60,color:"#151716",letterSpacing:"0.04em",textTransform:"uppercase",marginBottom:16,lineHeight:1 }}>{headline}</div>
        {name && <div style={{ fontFamily:"Poppins",fontWeight:700,fontSize:26,color:"#fff",marginBottom:28 }}>{name}</div>}
        <div style={{ display:"flex",gap:40,justifyContent:"center",flexWrap:"wrap" }}>
          {phone && <div style={{ fontFamily:"Poppins",fontSize:17,color:"rgba(255,255,255,0.85)",display:"flex",alignItems:"center",gap:10 }}><span>☎</span>{phone}</div>}
          {email && <div style={{ fontFamily:"Poppins",fontSize:17,color:"rgba(255,255,255,0.85)",display:"flex",alignItems:"center",gap:10 }}><span>✉</span>{email}</div>}
        </div>
      </div>
    </div>
  );
}

// ── CLOSING / GRACIAS ─────────────────────────────────────
function ClosingSlide({ headline="¡GRACIAS!" }) {
  return (
    <div style={{ width:"100%",height:"100%", background:"linear-gradient(140deg,#0f3bfe 0%,#12f280 55%,#09562c 100%)", position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:40 }}>
      <HexPattern opacity={0.10} />
      <LogoMark />
      <SlideCaption />
      <div style={{ position:"relative",zIndex:1,textAlign:"center" }}>
        <div style={{ fontFamily:"Anta,sans-serif",fontSize:130,color:"#fff",letterSpacing:"0.04em",textTransform:"uppercase",lineHeight:1 }}>{headline}</div>
      </div>
      <div style={{ position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:24 }}>
        <div style={{ width:1,height:40,background:"rgba(255,255,255,0.35)" }} />
        <img src="../assets/logos/logo-white.png" alt="COLMEN IA" style={{ height:44,objectFit:"contain" }} />
      </div>
    </div>
  );
}

// Export
Object.assign(window, {
  LogoMark, SlideCaption, HexPattern, LightBlooms, DarkBokeh, Tag,
  TitleSlide, SectionSlide, ContentSlide, DataSlide,
  TwoColumnSlide, MethodologySlide, BigQuoteSlide,
  ContactSlide, ClosingSlide,
});
