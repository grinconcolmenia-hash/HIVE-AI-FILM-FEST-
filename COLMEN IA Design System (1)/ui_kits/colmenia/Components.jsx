// COLMEN IA — UI Kit Components
// All shared across index.html screens

// ── Shared styles ──────────────────────────────────────────
const C = {
  green: "#12f280",
  darkGreen: "#09562c",
  blue: "#0f3bfe",
  black: "#151716",
  white: "#ffffff",
  surface: "#f6fef9",
  muted: "rgba(21,23,22,0.55)",
  mutedLight: "rgba(21,23,22,0.35)",
};

// ── Navbar ─────────────────────────────────────────────────
function Navbar({ onNavigate, dark = false, active = "home" }) {
  const links = [
    { id: "home",      label: "Inicio" },
    { id: "services",  label: "Soluciones" },
    { id: "about",     label: "Nosotros" },
    { id: "contact",   label: "Contacto" },
  ];
  const s = {
    nav: {
      background: dark ? C.black : C.white,
      borderBottom: dark ? "1px solid rgba(18,242,128,0.12)" : "1px solid rgba(9,86,44,0.08)",
      display: "flex", alignItems: "center", padding: "0 48px",
      height: 68, gap: 40,
    },
    logo: { height: 32, objectFit: "contain" },
    links: { display: "flex", gap: 28, listStyle: "none", flex: 1 },
    link: (id) => ({
      fontFamily: "Poppins", fontSize: 14,
      color: active === id
        ? (dark ? C.green : C.darkGreen)
        : (dark ? "rgba(255,255,255,0.5)" : C.muted),
      fontWeight: active === id ? 600 : 400,
      textDecoration: "none", cursor: "pointer",
    }),
    cta: {
      background: C.green, color: C.black,
      fontFamily: "Poppins", fontWeight: 700, fontSize: 13,
      padding: "9px 22px", borderRadius: 9999,
      border: "none", cursor: "pointer",
      marginLeft: "auto",
    },
  };

  return (
    <nav style={s.nav}>
      <img
        src={dark ? "../../assets/logos/logo-white.png" : "../../assets/logos/logo-horizontal-black-green.png"}
        alt="COLMEN IA"
        style={s.logo}
      />
      <ul style={s.links}>
        {links.map(l => (
          <li key={l.id}>
            <span style={s.link(l.id)} onClick={() => onNavigate(l.id)}>{l.label}</span>
          </li>
        ))}
      </ul>
      <button style={s.cta} onClick={() => onNavigate("contact")}>Comenzar</button>
    </nav>
  );
}

// ── Footer ─────────────────────────────────────────────────
function Footer({ onNavigate }) {
  const s = {
    footer: {
      background: C.black, padding: "48px 48px 28px",
      borderTop: "1px solid rgba(18,242,128,0.1)",
    },
    top: { display: "flex", gap: 48, marginBottom: 40, flexWrap: "wrap" },
    logo: { height: 36 },
    brand: { display: "flex", flexDirection: "column", gap: 12, flex: 1 },
    tagline: { fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, maxWidth: 260 },
    col: { flex: 1 },
    colTitle: { fontFamily: "Poppins", fontWeight: 600, fontSize: 12, color: C.green, letterSpacing: "0.08em", marginBottom: 14 },
    colLinks: { listStyle: "none", display: "flex", flexDirection: "column", gap: 10 },
    colLink: { fontSize: 13, color: "rgba(255,255,255,0.5)", cursor: "pointer", textDecoration: "none" },
    bottom: { borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" },
    copy: { fontSize: 12, color: "rgba(255,255,255,0.25)" },
  };
  return (
    <footer style={s.footer}>
      <div style={s.top}>
        <div style={s.brand}>
          <img src="../../assets/logos/logo-white.png" alt="COLMEN IA" style={s.logo} />
          <p style={s.tagline}>Inteligencia artificial que trabaja como una colmena: organizada, eficiente y siempre activa.</p>
        </div>
        <div style={s.col}>
          <div style={s.colTitle}>SOLUCIONES</div>
          <ul style={s.colLinks}>
            {["Automatización", "Análisis de datos", "Agentes IA", "Consultoría"].map(t => (
              <li key={t}><span style={s.colLink} onClick={() => onNavigate("services")}>{t}</span></li>
            ))}
          </ul>
        </div>
        <div style={s.col}>
          <div style={s.colTitle}>EMPRESA</div>
          <ul style={s.colLinks}>
            {["Nosotros", "Blog", "Casos de éxito", "Contacto"].map(t => (
              <li key={t}><span style={s.colLink} onClick={() => onNavigate("about")}>{t}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div style={s.bottom}>
        <span style={s.copy}>© 2024 COLMEN IA. Todos los derechos reservados.</span>
        <span style={{ ...s.copy, color: C.green, fontWeight: 600 }}>Hecho con IA</span>
      </div>
    </footer>
  );
}

// ── Badge ──────────────────────────────────────────────────
function Badge({ children, variant = "green" }) {
  const colors = {
    green:   { bg: "rgba(18,242,128,0.12)", color: C.green },
    dark:    { bg: "rgba(9,86,44,0.15)",    color: C.darkGreen },
    blue:    { bg: "rgba(15,59,254,0.12)",  color: C.blue },
    outline: { bg: "transparent", color: C.darkGreen, border: `1.5px solid ${C.darkGreen}` },
  };
  const v = colors[variant] || colors.green;
  return (
    <span style={{
      fontFamily: "Poppins", fontWeight: 600, fontSize: 11,
      borderRadius: 9999, padding: "3px 12px",
      letterSpacing: "0.06em",
      display: "inline-block",
      border: v.border || "none",
      ...v,
    }}>{children}</span>
  );
}

// ── Button ─────────────────────────────────────────────────
function Btn({ children, variant = "primary", onClick, style: extra }) {
  const variants = {
    primary: { background: C.green, color: C.black },
    dark:    { background: C.black, color: C.green },
    outline: { background: "transparent", color: C.darkGreen, border: `2px solid ${C.darkGreen}` },
    blue:    { background: C.blue, color: C.white },
    ghost:   { background: "transparent", color: C.darkGreen },
    white:   { background: C.white, color: C.black },
    "outline-white": { background: "transparent", color: C.white, border: "2px solid rgba(255,255,255,0.4)" },
  };
  const v = variants[variant] || variants.primary;
  return (
    <button
      onClick={onClick}
      style={{
        fontFamily: "Poppins", fontWeight: 600, fontSize: 14,
        padding: "11px 26px", borderRadius: 9999,
        border: "none", cursor: "pointer",
        transition: "opacity 0.15s, transform 0.1s",
        letterSpacing: "0.01em",
        ...v, ...extra,
      }}
      onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "scale(1.02)"; }}
      onMouseLeave={e => { e.currentTarget.style.opacity = "1";    e.currentTarget.style.transform = "scale(1)"; }}
    >{children}</button>
  );
}

// ── Section container ──────────────────────────────────────
function Section({ children, style: extra, bg }) {
  return (
    <section style={{ padding: "80px 48px", background: bg || C.white, ...extra }}>
      {children}
    </section>
  );
}

// ── Service Card ───────────────────────────────────────────
function ServiceCard({ icon, title, desc, dark }) {
  return (
    <div style={{
      background: dark ? "#1c2120" : C.white,
      border: dark ? "1px solid rgba(18,242,128,0.12)" : "1px solid rgba(9,86,44,0.1)",
      borderRadius: 16, padding: "28px 24px",
      boxShadow: dark ? "0 4px 24px rgba(18,242,128,0.08)" : "0 2px 16px rgba(0,0,0,0.06)",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = dark ? "0 8px 40px rgba(18,242,128,0.18)" : "0 8px 32px rgba(0,0,0,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";    e.currentTarget.style.boxShadow = dark ? "0 4px 24px rgba(18,242,128,0.08)" : "0 2px 16px rgba(0,0,0,0.06)"; }}
    >
      <div style={{ fontSize: 28, marginBottom: 14 }}>{icon}</div>
      <div style={{ fontFamily: "Anta, sans-serif", fontSize: 16, color: dark ? C.white : C.black, marginBottom: 10, letterSpacing: "0.03em" }}>{title}</div>
      <div style={{ fontSize: 13, lineHeight: 1.65, color: dark ? "rgba(255,255,255,0.55)" : C.muted }}>{desc}</div>
    </div>
  );
}

// ── Stat ───────────────────────────────────────────────────
function Stat({ value, label }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "Anta, sans-serif", fontSize: 42, color: C.green, letterSpacing: "0.02em", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 6, letterSpacing: "0.04em" }}>{label}</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREENS
// ══════════════════════════════════════════════════════════

// ── HOME ───────────────────────────────────────────────────
function HomeScreen({ onNavigate }) {
  return (
    <div>
      <Navbar onNavigate={onNavigate} active="home" />

      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #151716 0%, #09562c 100%)",
        padding: "100px 48px 80px",
        position: "relative",
        overflow: "hidden",
        minHeight: 520,
        display: "flex", alignItems: "center",
      }}>
        {/* Bokeh blobs */}
        <div style={{ position:"absolute", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(18,242,128,0.18) 0%,transparent 70%)", top:-100, right:-100, pointerEvents:"none" }}></div>
        <div style={{ position:"absolute", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(15,59,254,0.15) 0%,transparent 70%)", bottom:0, left:100, pointerEvents:"none" }}></div>
        {/* Hex pattern overlay */}
        <div style={{ position:"absolute", inset:0, opacity:0.04, backgroundImage:"url(../../assets/Fondo PPT 2.png)", backgroundSize:"cover", pointerEvents:"none" }}></div>

        <div style={{ maxWidth: 700, position: "relative", zIndex: 1 }}>
          <Badge variant="green" >IA · INNOVACIÓN · COLMENA</Badge>
          <h1 style={{
            fontFamily: "Anta, sans-serif", fontSize: 64, color: C.white,
            lineHeight: 1.05, letterSpacing: "0.02em", margin: "20px 0 16px",
          }}>
            COLMEN <span style={{ color: C.green }}>IA</span>
          </h1>
          <p style={{
            fontFamily: "TiltNeon, sans-serif", fontSize: 22,
            color: "rgba(255,255,255,0.75)", marginBottom: 16, lineHeight: 1.4,
          }}>
            Inteligencia Artificial que trabaja como una colmena
          </p>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, maxWidth: 520, marginBottom: 36 }}>
            Automatizamos y potenciamos tus procesos empresariales con algoritmos de IA que generan calma, control y resultados.
          </p>
          <div style={{ display: "flex", gap: 14 }}>
            <Btn onClick={() => onNavigate("services")}>Ver soluciones</Btn>
            <Btn variant="outline-white" onClick={() => onNavigate("contact")}>Agendar demo</Btn>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: C.black, padding: "40px 48px", display: "flex", justifyContent: "space-around", gap: 32, flexWrap: "wrap" }}>
        <Stat value="+200" label="EMPRESAS ATENDIDAS" />
        <Stat value="98%" label="SATISFACCIÓN CLIENTE" />
        <Stat value="3x" label="MÁS EFICIENCIA" />
        <Stat value="24/7" label="OPERACIÓN CONTINUA" />
      </div>

      {/* Services preview */}
      <Section bg={C.surface}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <Badge variant="dark">SOLUCIONES</Badge>
          <h2 style={{ fontFamily: "Anta, sans-serif", fontSize: 36, marginTop: 14, letterSpacing: "0.02em" }}>
            La colmena de <span style={{ color: C.darkGreen }}>soluciones</span>
          </h2>
          <p style={{ fontSize: 15, color: C.muted, marginTop: 10, maxWidth: 500, margin: "10px auto 0" }}>
            Cada producto de COLMEN IA está diseñado para resolver puntos de dolor reales con tecnología que funciona.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          <ServiceCard icon="⬡" title="Automatización" desc="Optimiza flujos operativos y elimina tareas repetitivas con agentes de IA personalizados." />
          <ServiceCard icon="⬡" title="Análisis de Datos" desc="Convierte datos dispersos en decisiones estratégicas con dashboards inteligentes en tiempo real." />
          <ServiceCard icon="⬡" title="Agentes IA" desc="Implementa agentes conversacionales que atienden clientes, califican leads y gestionan procesos." />
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Btn variant="dark" onClick={() => onNavigate("services")}>Ver todas las soluciones</Btn>
        </div>
      </Section>

      {/* CTA Banner */}
      <div style={{
        background: "linear-gradient(135deg, #12f280, #09562c)",
        padding: "64px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: 32, flexWrap: "wrap",
      }}>
        <div>
          <h2 style={{ fontFamily: "Anta, sans-serif", fontSize: 32, color: C.black, letterSpacing: "0.02em" }}>
            ¿Listo para transformar tu empresa?
          </h2>
          <p style={{ fontSize: 15, color: "rgba(21,23,22,0.65)", marginTop: 8 }}>
            Agenda una demo gratuita y descubre el poder de la IA aplicada.
          </p>
        </div>
        <Btn variant="dark" onClick={() => onNavigate("contact")}>Comenzar ahora</Btn>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

// ── SERVICES ───────────────────────────────────────────────
function ServicesScreen({ onNavigate }) {
  const services = [
    { title: "Automatización de Procesos", desc: "Eliminamos tareas manuales y repetitivas a través de flujos inteligentes que operan 24/7 sin intervención humana.", detail: "RPA · Flujos automáticos · Integraciones API" },
    { title: "Análisis e Inteligencia de Datos", desc: "Convertimos datos crudos en insights accionables con modelos predictivos y dashboards en tiempo real.", detail: "Machine Learning · Power BI · Visualización" },
    { title: "Agentes Conversacionales IA", desc: "Chatbots y asistentes virtuales entrenados con tu negocio para atender clientes y gestionar procesos.", detail: "NLP · Integración WhatsApp · CRM" },
    { title: "Consultoría en Transformación IA", desc: "Acompañamiento estratégico para identificar oportunidades de IA en tu organización y trazar la hoja de ruta.", detail: "Diagnóstico · Roadmap · Capacitación" },
    { title: "Automatización de Marketing", desc: "Campañas inteligentes, segmentación predictiva y personalización a escala con IA generativa.", detail: "Lead scoring · Email IA · Personalización" },
    { title: "Integración de Sistemas", desc: "Conectamos tus herramientas actuales con soluciones IA sin necesidad de reemplazar tu infraestructura.", detail: "ERP · CRM · APIs · Webhooks" },
  ];
  return (
    <div>
      <Navbar onNavigate={onNavigate} dark active="services" />
      {/* Hero */}
      <div style={{ background: C.black, padding: "72px 48px 56px", backgroundImage: "url(../../assets/Fondo PPT 2.png)", backgroundSize: "cover", backgroundPosition: "center" }}>
        <Badge variant="green">SOLUCIONES</Badge>
        <h1 style={{ fontFamily: "Anta, sans-serif", fontSize: 48, color: C.white, marginTop: 16, letterSpacing: "0.02em", lineHeight: 1.1 }}>
          La colmena de <span style={{ color: C.green }}>soluciones IA</span>
        </h1>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", marginTop: 12, maxWidth: 540, lineHeight: 1.7 }}>
          Cada solución está diseñada para resolver un punto de dolor concreto, con tecnología que genera calma y control.
        </p>
      </div>
      {/* Services grid */}
      <Section bg={C.black} style={{ paddingTop: 48 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {services.map(s => (
            <div key={s.title} style={{
              background: "#1c2120", border: "1px solid rgba(18,242,128,0.1)",
              borderRadius: 16, padding: "28px 24px", cursor: "default",
              transition: "border-color 0.2s, transform 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(18,242,128,0.4)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(18,242,128,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontFamily: "Anta, sans-serif", fontSize: 16, color: C.white, marginBottom: 10, letterSpacing: "0.03em" }}>{s.title}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, marginBottom: 16 }}>{s.desc}</div>
              <div style={{ fontSize: 11, color: C.green, fontWeight: 600, letterSpacing: "0.05em" }}>{s.detail}</div>
            </div>
          ))}
        </div>
      </Section>
      <div style={{ background: C.black, padding: "0 48px 80px", textAlign: "center" }}>
        <Btn onClick={() => onNavigate("contact")}>Agendar consulta gratuita</Btn>
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

// ── ABOUT ──────────────────────────────────────────────────
function AboutScreen({ onNavigate }) {
  const team = [
    { name: "Camila Rodríguez", role: "CEO & Fundadora" },
    { name: "Andrés Morales",   role: "CTO · IA & Datos" },
    { name: "Valentina Torres", role: "Head de Producto" },
    { name: "Daniel Ospina",    role: "Lead Engineer" },
  ];
  return (
    <div>
      <Navbar onNavigate={onNavigate} active="about" />
      <Section bg={C.surface} style={{ paddingBottom: 60 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <Badge variant="dark">NOSOTROS</Badge>
            <h1 style={{ fontFamily: "Anta, sans-serif", fontSize: 40, marginTop: 16, lineHeight: 1.1, letterSpacing: "0.02em" }}>
              Somos la <span style={{ color: C.darkGreen }}>colmena</span> que impulsa tu IA
            </h1>
            <p style={{ fontSize: 15, color: C.muted, marginTop: 16, lineHeight: 1.75 }}>
              COLMEN IA nació de la convicción de que la inteligencia artificial puede ser accesible, controlada y transformadora para cualquier empresa latinoamericana. Combinamos algoritmos de vanguardia con acompañamiento humano.
            </p>
            <p style={{ fontSize: 15, color: C.muted, marginTop: 12, lineHeight: 1.75 }}>
              Nuestro nombre viene de <strong>colmena</strong> + <strong>IA</strong>: una organización donde cada pieza trabaja en sincronía para generar resultados extraordinarios.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 16 }}>
              <Btn onClick={() => onNavigate("contact")}>Trabajemos juntos</Btn>
              <Btn variant="outline" onClick={() => onNavigate("services")}>Ver soluciones</Btn>
            </div>
          </div>
          <div style={{
            background: "linear-gradient(135deg, #12f280, #09562c)",
            borderRadius: 24, padding: 40, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <img src="../../assets/logos/logo-vertical-black-green.png" alt="COLMEN IA" style={{ maxWidth: 240, filter: "brightness(0)" }} />
          </div>
        </div>
      </Section>
      {/* Values */}
      <Section bg={C.white}>
        <h2 style={{ fontFamily: "Anta, sans-serif", fontSize: 28, textAlign: "center", marginBottom: 40, letterSpacing: "0.02em" }}>
          Nuestros valores
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {[
            { v: "Innovación", d: "Siempre a la vanguardia de la tecnología IA, aplicando lo último para resolver problemas reales." },
            { v: "Confianza", d: "Construimos relaciones duraderas basadas en transparencia, resultados medibles y acompañamiento continuo." },
            { v: "Calma y control", d: "Nuestros productos están diseñados para que sientas que tienes el control total de tu operación." },
          ].map(val => (
            <div key={val.v} style={{ textAlign: "center", padding: "28px 20px", borderRadius: 16, background: C.surface, border: "1px solid rgba(9,86,44,0.08)" }}>
              <div style={{ fontFamily: "Anta, sans-serif", fontSize: 18, color: C.darkGreen, marginBottom: 10, letterSpacing: "0.03em" }}>{val.v}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.65 }}>{val.d}</div>
            </div>
          ))}
        </div>
      </Section>
      {/* Team */}
      <Section bg={C.surface}>
        <h2 style={{ fontFamily: "Anta, sans-serif", fontSize: 28, textAlign: "center", marginBottom: 40, letterSpacing: "0.02em" }}>Equipo</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {team.map(m => (
            <div key={m.name} style={{ textAlign: "center", background: C.white, borderRadius: 16, padding: "28px 16px", border: "1px solid rgba(9,86,44,0.08)" }}>
              <div style={{ width: 64, height: 64, background: "linear-gradient(135deg,#12f280,#09562c)", borderRadius: "50%", margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "Anta, sans-serif", fontSize: 22, color: C.black }}>{m.name[0]}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{m.name}</div>
              <div style={{ fontSize: 12, color: C.darkGreen, fontWeight: 600 }}>{m.role}</div>
            </div>
          ))}
        </div>
      </Section>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

// ── CONTACT ────────────────────────────────────────────────
function ContactScreen({ onNavigate }) {
  const { useState: useS } = React;
  const [sent, setSent] = useS(false);
  const [form, setForm] = useS({ nombre: "", email: "", empresa: "", mensaje: "" });
  const field = (label, key, type = "text", placeholder = "") => (
    <div style={{ marginBottom: 18 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.darkGreen, marginBottom: 6, letterSpacing: "0.04em" }}>{label}</label>
      {key === "mensaje"
        ? <textarea rows={4} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} style={{ fontFamily: "Poppins", fontSize: 14, border: "1.5px solid rgba(9,86,44,0.2)", borderRadius: 10, padding: "10px 14px", width: "100%", outline: "none", resize: "vertical", color: C.black }} />
        : <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} style={{ fontFamily: "Poppins", fontSize: 14, border: "1.5px solid rgba(9,86,44,0.2)", borderRadius: 10, padding: "10px 14px", width: "100%", outline: "none", color: C.black }} />
      }
    </div>
  );
  return (
    <div>
      <Navbar onNavigate={onNavigate} active="contact" />
      <Section bg={C.surface}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, maxWidth: 960, margin: "0 auto" }}>
          {/* Left */}
          <div>
            <Badge variant="dark">CONTACTO</Badge>
            <h1 style={{ fontFamily: "Anta, sans-serif", fontSize: 36, marginTop: 16, lineHeight: 1.1, letterSpacing: "0.02em" }}>
              Hablemos de tu <span style={{ color: C.darkGreen }}>proyecto</span>
            </h1>
            <p style={{ fontSize: 15, color: C.muted, marginTop: 14, lineHeight: 1.75 }}>
              Agenda una sesión gratuita con nuestro equipo y descubre cómo COLMEN IA puede transformar tu empresa.
            </p>
            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "Email", val: "hola@colmenia.com" },
                { label: "WhatsApp", val: "+57 300 000 0000" },
                { label: "LinkedIn", val: "linkedin.com/company/colmenia" },
              ].map(c => (
                <div key={c.label} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ width: 36, height: 36, background: C.green, borderRadius: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 14, color: C.black, fontWeight: 700 }}>→</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: C.darkGreen, letterSpacing: "0.05em" }}>{c.label}</div>
                    <div style={{ fontSize: 13, color: C.muted }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Right: Form */}
          <div style={{ background: C.white, borderRadius: 20, padding: 36, boxShadow: "0 4px 32px rgba(0,0,0,0.08)", border: "1px solid rgba(9,86,44,0.08)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
                <div style={{ fontFamily: "Anta, sans-serif", fontSize: 22, color: C.darkGreen, marginBottom: 8 }}>¡Mensaje enviado!</div>
                <div style={{ fontSize: 14, color: C.muted }}>Te contactaremos en menos de 24 horas.</div>
                <div style={{ marginTop: 24 }}>
                  <Btn variant="outline" onClick={() => { setSent(false); setForm({ nombre: "", email: "", empresa: "", mensaje: "" }); }}>Enviar otro</Btn>
                </div>
              </div>
            ) : (
              <div>
                <h3 style={{ fontFamily: "Anta, sans-serif", fontSize: 20, marginBottom: 24, color: C.black, letterSpacing: "0.02em" }}>Solicitar demo gratuita</h3>
                {field("NOMBRE COMPLETO", "nombre", "text", "Tu nombre")}
                {field("EMAIL", "email", "email", "tu@empresa.com")}
                {field("EMPRESA", "empresa", "text", "Nombre de tu empresa")}
                {field("MENSAJE", "mensaje", "text", "¿En qué podemos ayudarte?")}
                <Btn onClick={() => setSent(true)} style={{ width: "100%", textAlign: "center" }}>Enviar mensaje</Btn>
              </div>
            )}
          </div>
        </div>
      </Section>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

// ── DASHBOARD ──────────────────────────────────────────────
function DashboardScreen({ onNavigate }) {
  const { useState: useS } = React;
  const [activeModule, setActiveModule] = useS("resumen");

  const modules = ["resumen", "automatizaciones", "análisis", "agentes", "configuración"];

  const metricCards = [
    { label: "Tareas automatizadas", value: "1,284", delta: "+12% esta semana", positive: true },
    { label: "Tiempo ahorrado", value: "342h", delta: "+8% este mes", positive: true },
    { label: "Agentes activos", value: "7", delta: "2 en configuración", positive: null },
    { label: "Satisfacción cliente", value: "98.2%", delta: "+0.4pts", positive: true },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0e1210" }}>
      {/* Sidebar */}
      <div style={{
        width: 220, background: C.black,
        borderRight: "1px solid rgba(18,242,128,0.1)",
        display: "flex", flexDirection: "column",
        padding: "24px 0", flexShrink: 0,
      }}>
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid rgba(18,242,128,0.08)" }}>
          <img src="../../assets/logos/logo-white.png" alt="COLMEN IA" style={{ height: 28 }} />
        </div>
        <nav style={{ padding: "16px 0", flex: 1 }}>
          {modules.map(m => (
            <div
              key={m}
              onClick={() => setActiveModule(m)}
              style={{
                padding: "10px 20px",
                cursor: "pointer",
                fontSize: 13,
                fontFamily: "Poppins",
                fontWeight: activeModule === m ? 600 : 400,
                color: activeModule === m ? C.green : "rgba(255,255,255,0.45)",
                background: activeModule === m ? "rgba(18,242,128,0.08)" : "transparent",
                borderLeft: activeModule === m ? `3px solid ${C.green}` : "3px solid transparent",
                textTransform: "capitalize",
                transition: "all 0.15s",
              }}
            >{m}</div>
          ))}
        </nav>
        <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(18,242,128,0.08)" }}>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginBottom: 8 }}>EMPRESA</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>Mi Empresa S.A.S</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)" }}>Plan Pro · Activo</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Top bar */}
        <div style={{
          background: C.black, borderBottom: "1px solid rgba(18,242,128,0.08)",
          padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontFamily: "Anta, sans-serif", fontSize: 18, color: C.white, letterSpacing: "0.03em", textTransform: "capitalize" }}>{activeModule}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>Última actualización: hace 2 minutos</div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#12f280,#09562c)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "Anta, sans-serif", fontSize: 14, color: C.black }}>M</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: 32 }}>
          {/* Metric cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
            {metricCards.map(m => (
              <div key={m.label} style={{
                background: "#1c2120", borderRadius: 12, padding: "20px 18px",
                border: "1px solid rgba(18,242,128,0.08)",
              }}>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.05em", marginBottom: 10 }}>{m.label.toUpperCase()}</div>
                <div style={{ fontFamily: "Anta, sans-serif", fontSize: 30, color: C.white, letterSpacing: "0.02em" }}>{m.value}</div>
                <div style={{ fontSize: 11, color: m.positive === true ? C.green : m.positive === false ? "#ff6b6b" : "rgba(255,255,255,0.35)", marginTop: 6, fontWeight: 600 }}>{m.delta}</div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
            {/* Activity chart placeholder */}
            <div style={{ background: "#1c2120", borderRadius: 14, padding: 24, border: "1px solid rgba(18,242,128,0.08)" }}>
              <div style={{ fontFamily: "Anta, sans-serif", fontSize: 14, color: C.white, marginBottom: 20, letterSpacing: "0.03em" }}>ACTIVIDAD SEMANAL</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 100 }}>
                {[65, 80, 45, 90, 70, 100, 85].map((h, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ height: h, background: `linear-gradient(to top, #09562c, #12f280)`, borderRadius: "4px 4px 0 0", width: "100%", opacity: i === 5 ? 1 : 0.6 }}></div>
                    <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>{"LMXJVSD"[i]}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Active agents */}
            <div style={{ background: "#1c2120", borderRadius: 14, padding: 24, border: "1px solid rgba(18,242,128,0.08)" }}>
              <div style={{ fontFamily: "Anta, sans-serif", fontSize: 14, color: C.white, marginBottom: 16, letterSpacing: "0.03em" }}>AGENTES ACTIVOS</div>
              {[
                { name: "Agente Ventas", status: "Activo", tasks: 234 },
                { name: "Agente Soporte", status: "Activo", tasks: 189 },
                { name: "Agente Email", status: "Activo", tasks: 412 },
                { name: "Agente Datos", status: "Config.", tasks: 0 },
              ].map(a => (
                <div key={a.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div>
                    <div style={{ fontSize: 12, color: C.white, fontWeight: 500 }}>{a.name}</div>
                    <div style={{ fontSize: 10, color: a.status === "Activo" ? C.green : "rgba(255,255,255,0.3)" }}>{a.status}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{a.tasks > 0 ? `${a.tasks} tareas` : "—"}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export all to window
Object.assign(window, {
  Navbar, Footer, Badge, Btn, Section, ServiceCard, Stat,
  HomeScreen, ServicesScreen, AboutScreen, ContactScreen, DashboardScreen,
});
