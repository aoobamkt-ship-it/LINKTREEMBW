import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  User, Users, Globe, MessageCircle, MessageSquare,
  Key, Share2, MapPin, Navigation, Star, Play,
  ChevronDown, ExternalLink, Youtube,
} from "lucide-react";

// ── tokens ──────────────────────────────────────────────────────────
const GOLD        = "#C9A84C";
const GREEN       = "#617A6A";
const TXT         = "#F5F0E8";
const TXT2        = "rgba(245,240,232,0.55)";
const CARD        = "#141414";
const CBORDER     = "rgba(201,168,76,0.15)";
const MBW_WA      = "https://wa.me/5514998762080";

// ── team ────────────────────────────────────────────────────────────
const team = [
  { name: "Beta Pilates (Roberta Venanzoni)", specialty: "Pilates",                          photo: "/assets/equipe/beta-pilates.png",       pos: "center center" },
  { name: "Beatriz Azevedo",                  specialty: "Fisioterapia e Reabilitação",       photo: "/assets/equipe/beatriz-azevedo.png",    pos: "center top"    },
  { name: "Mariana Guedes",                   specialty: "Psicologia · Neuropsicologia",      photo: "/assets/equipe/mariana-guedes.png",     pos: "center center" },
  { name: "Pedro Tosi",                       specialty: "Ortopedia",                         photo: "/assets/equipe/pedro-tosi.png",         pos: "center center" },
  { name: "Maria Cláudia Belei",              specialty: "Geriatria",                         photo: "/assets/equipe/maria-claudia-belei.png",pos: "center top"    },
  { name: "Ligia",                            specialty: "Enfermagem",                        photo: "/assets/equipe/ligia.png",              pos: "center top"    },
  { name: "Dra. Erika Okada",                 specialty: "Otorrinolaringologia",              photo: "/assets/equipe/erika-okada.png",        pos: "center center" },
  { name: "Márcio Magnani",                   specialty: "Nutrição · Mediterraneum Nutrition",photo: "/assets/equipe/marcio-magnani.png",     pos: "center top"    },
  { name: "Halina",                           specialty: "Nutrição",                          photo: "/assets/equipe/halina.png",             pos: "center center" },
  { name: "Rafael Malfará",                   specialty: "Osteopatia",                        photo: "/assets/equipe/rafael-malfara.png",     pos: "center top"    },
  { name: "Luiz Felipe",                      specialty: "Odontologia Estética",              photo: "/assets/equipe/luiz-felipe.png",        pos: "80% top"       },
  { name: "Dra. Lorena Bravo",                specialty: "Odontologia",                       photo: "/assets/equipe/lorena-bravo.png",       pos: "center top"    },
  { name: "Sthefania Lorenzetti",             specialty: "Psicologia",                        photo: "/assets/equipe/sthefania-lorenzetti.png",pos: "center top"   },
  { name: "João Pedro Diniz",                 specialty: "Advogado MBW",                      photo: "/assets/equipe/joao-pedro-diniz.png",   pos: "center top"    },
];

// ── inline brand icons ───────────────────────────────────────────────
function IcoInstagram({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IcoFacebook({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

// ── avatar component ─────────────────────────────────────────────────
function Avatar({
  photo, name, pos, size, borderColor = GOLD,
}: {
  photo: string; name: string; pos: string; size: number; borderColor?: string;
}) {
  const [err, setErr] = useState(false);
  const br = size >= 72 ? "12px" : "10px";
  return (
    <div style={{
      width: size, height: size, minWidth: size, borderRadius: br,
      border: `${size >= 72 ? 2 : 1.5}px solid ${err ? borderColor + "80" : borderColor}`,
      background: err ? `${borderColor}15` : "#111",
      color: borderColor, overflow: "hidden",
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    }}>
      {err ? (
        <User size={size * 0.4} strokeWidth={1.5} />
      ) : (
        <img
          src={photo}
          alt={name}
          onError={() => setErr(true)}
          style={{
            width: "100%", height: "100%",
            objectFit: "cover",
            objectPosition: pos, // ajustar individualmente após upload da foto real
          }}
        />
      )}
    </div>
  );
}

// ── accordion block ──────────────────────────────────────────────────
function AccordionBlock({
  icon, label, open, onToggle, children,
}: {
  icon: React.ReactNode; label: string;
  open: boolean; onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div style={{
      background: CARD, border: `1px solid ${CBORDER}`,
      borderRadius: 14, overflow: "hidden",
    }}>
      <button
        onClick={onToggle}
        style={{
          width: "100%", height: 56, display: "flex", alignItems: "center",
          gap: 12, padding: "0 20px", background: "transparent", border: "none",
          cursor: "pointer", color: TXT,
          transition: "background 200ms ease",
        }}
        onMouseEnter={e => (e.currentTarget.style.background = "rgba(201,168,76,0.05)")}
        onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
      >
        <span style={{ color: GOLD, display: "flex", flexShrink: 0 }}>{icon}</span>
        <span style={{ flex: 1, textAlign: "left", fontFamily: "Inter", fontSize: 15, fontWeight: 500, color: TXT }}>
          {label}
        </span>
        <ChevronDown
          size={18}
          style={{
            color: GOLD, flexShrink: 0,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 250ms ease",
          }}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── link row (used inside accordions) ───────────────────────────────
function LinkRow({
  icon, label, sub, href, disabled = false, last = false,
}: {
  icon: React.ReactNode; label: string; sub?: string;
  href?: string; disabled?: boolean; last?: boolean;
}) {
  const inner = (
    <div
      style={{
        display: "flex", alignItems: "center", gap: 14,
        padding: "14px 20px",
        borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.04)",
        background: "transparent",
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? "default" : "pointer",
        transition: "background 200ms ease",
        minHeight: 48,
        pointerEvents: disabled ? "none" : "auto",
      }}
      onMouseEnter={e => { if (!disabled) (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.04)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
    >
      <span style={{ color: disabled ? `${GOLD}66` : GOLD, display: "flex", flexShrink: 0 }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontFamily: "Inter", fontSize: 14, fontWeight: 500, color: disabled ? `${TXT}66` : TXT, margin: 0 }}>{label}</p>
        {sub && <p style={{ fontFamily: "Inter", fontSize: 11, color: disabled ? "rgba(245,240,232,0.3)" : TXT2, margin: "2px 0 0" }}>{sub}</p>}
      </div>
      {disabled ? (
        <span style={{
          fontSize: 10, fontFamily: "Inter", color: GOLD,
          background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: 99, padding: "2px 8px", flexShrink: 0,
        }}>Em breve</span>
      ) : href ? (
        <ExternalLink size={14} style={{ color: `${GOLD}80`, flexShrink: 0 }} />
      ) : null}
    </div>
  );

  if (disabled || !href) return inner;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>
      {inner}
    </a>
  );
}

// ── main ─────────────────────────────────────────────────────────────
export default function App() {
  const [logoErr, setLogoErr] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (id: string) => setOpen(prev => prev === id ? null : id);

  return (
    <div style={{ minHeight: "100dvh", background: "#0A0A0A", display: "flex", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: 480, margin: "0 auto", padding: "0 16px 48px" }}>

        {/* HEADER */}
        <div style={{ paddingTop: 32, paddingBottom: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          {logoErr ? (
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 600, color: GOLD, letterSpacing: "0.1em" }}>
              MBW
            </span>
          ) : (
            <img
              src="/assets/logo-mbw.png"
              alt="MBW"
              onError={() => setLogoErr(true)}
              style={{ height: 44, width: "auto" }}
            />
          )}
          <div style={{ width: 40, height: 1, background: "rgba(201,168,76,0.25)" }} />
        </div>

        {/* BLOCO 1 — Dra. Fernanda Bento */}
        <div style={{
          background: "linear-gradient(145deg, #1a2420 0%, #0f1a16 100%)",
          border: "1px solid rgba(97,122,106,0.4)",
          borderRadius: 16, padding: 24, marginBottom: 8,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <Avatar
              photo="/assets/equipe/fernanda-bento.png"
              name="Dra. Fernanda Bento"
              pos="center top" // ajustar após upload da foto real
              size={72}
              borderColor={GREEN}
            />
            <div>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 22, fontWeight: 500, color: TXT, margin: 0, lineHeight: 1.2,
              }}>
                Dra. Fernanda Bento
              </h1>
              <p style={{
                fontFamily: "Inter", fontSize: 11, letterSpacing: "0.08em",
                color: "rgba(97,122,106,0.9)", textTransform: "uppercase",
                margin: "6px 0 0",
              }}>
                Fundadora · Método Iceberg
              </p>
            </div>
          </div>

          <div style={{ height: 1, background: "rgba(97,122,106,0.2)", margin: "0 0 16px" }} />

          <div style={{ display: "flex", gap: 8 }}>
            <a
              href="https://drafernandabento.com.br"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                gap: 7, height: 44, borderRadius: 8,
                background: GREEN, color: "#fff",
                fontFamily: "Inter", fontSize: 13, fontWeight: 500,
                textDecoration: "none", transition: "all 200ms ease",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
            >
              <Globe size={16} />
              Site Pessoal
            </a>

            <a
              href="#" // TODO: inserir URL do canal YouTube da Dra. Fernanda
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                gap: 7, height: 44, borderRadius: 8,
                background: "transparent", border: `1px solid ${GREEN}`,
                color: GREEN, fontFamily: "Inter", fontSize: 13, fontWeight: 500,
                textDecoration: "none", transition: "all 200ms ease",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
            >
              <Youtube size={16} />
              YouTube
            </a>
          </div>
        </div>

        {/* GAP wrapper for accordion blocks */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>

          {/* BLOCO 2 — Nossa Equipe */}
          <AccordionBlock
            icon={<Users size={20} strokeWidth={1.75} />}
            label="Nossa Equipe"
            open={open === "equipe"}
            onToggle={() => toggle("equipe")}
          >
            {team.map((pro, i) => (
              <a
                key={i}
                href={MBW_WA}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "block", textDecoration: "none" }}
              >
                <div
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "14px 20px",
                    borderBottom: i < team.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    cursor: "pointer", transition: "background 200ms ease", minHeight: 48,
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(201,168,76,0.04)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                >
                  <Avatar
                    photo={pro.photo}
                    name={pro.name}
                    pos={pro.pos}
                    size={44}
                    borderColor={`${GOLD}80`}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "Inter", fontSize: 14, fontWeight: 500, color: TXT, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {pro.name}
                    </p>
                    <p style={{ fontFamily: "Inter", fontSize: 11, color: TXT2, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {pro.specialty}
                    </p>
                  </div>
                  <MessageCircle size={18} style={{ color: GOLD, flexShrink: 0 }} strokeWidth={1.75} />
                </div>
              </a>
            ))}
          </AccordionBlock>

          {/* BLOCO 3 — Fale Conosco */}
          <AccordionBlock
            icon={<MessageSquare size={20} strokeWidth={1.75} />}
            label="Fale Conosco"
            open={open === "contato"}
            onToggle={() => toggle("contato")}
          >
            <LinkRow
              icon={<MessageCircle size={20} strokeWidth={1.75} />}
              label="WhatsApp MBW"
              sub="Atendimento geral"
              href={`${MBW_WA}?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Vim%20pelo%20Linktree%21`}
            />
            <LinkRow
              icon={<Key size={20} strokeWidth={1.75} />}
              label="Locação de Salas"
              sub="Conheça nossos espaços"
              href="https://wa.me/5514996886820?text=Ol%C3%A1%20Jo%C3%A3o%20Weyne%2C%20tudo%20bem%3F%20Tenho%20interesse%20em%20realizar%20uma%20visita%20para%20conhecer%20as%20salas%20dispon%C3%ADveis%20na%20MBW."
              last
            />
          </AccordionBlock>

          {/* BLOCO 4 — Redes Sociais */}
          <AccordionBlock
            icon={<Share2 size={20} strokeWidth={1.75} />}
            label="Redes Sociais"
            open={open === "social"}
            onToggle={() => toggle("social")}
          >
            <LinkRow
              icon={<IcoInstagram size={20} />}
              label="Instagram"
              sub="@mbwespacointegrativo"
              href="https://www.instagram.com/mbwespacointegrativo"
            />
            <LinkRow
              icon={<IcoFacebook size={20} />}
              label="Facebook"
              sub="MBW Espaço Integrativo"
              href="https://www.facebook.com/profile.php?id=61571126841002"
              last
            />
          </AccordionBlock>

          {/* BLOCO 5 — Localização e Acesso */}
          <AccordionBlock
            icon={<MapPin size={20} strokeWidth={1.75} />}
            label="Localização e Acesso"
            open={open === "local"}
            onToggle={() => toggle("local")}
          >
            <LinkRow
              icon={<Navigation size={20} strokeWidth={1.75} />}
              label="Nossa Localização"
              sub="R. Genésio Gazola, 691 · Chácara Peixe"
              href="https://maps.app.goo.gl/WXvr54oNYjAHDz6"
            />
            <LinkRow
              icon={<Star size={20} strokeWidth={1.75} />}
              label="Avalie a MBW"
              sub="Sua opinião faz a diferença"
              href="https://share.google/XI6XsOocLyk752OKs"
            />
            <LinkRow
              icon={<Play size={20} strokeWidth={1.75} />}
              label="Como Chegar"
              sub="Vídeo em breve"
              disabled
            />
            <LinkRow
              icon={<Globe size={20} strokeWidth={1.75} />}
              label="Nosso Site"
              sub="Em desenvolvimento"
              disabled
              last
            />
          </AccordionBlock>

        </div>

        {/* FOOTER */}
        <div style={{ marginTop: 40, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <p style={{ fontFamily: "Inter", fontSize: 11, color: "rgba(245,240,232,0.3)", letterSpacing: "0.05em", margin: 0 }}>
            Desenvolvido por
          </p>
          <a
            href="https://aoobamkt.com.br"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", transition: "opacity 200ms ease" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.7"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
          >
            <img src="/assets/logo-aooba.png" alt="AOOBA Mkt" style={{ height: 24, width: "auto", display: "block" }} />
          </a>
        </div>

      </div>
    </div>
  );
}
