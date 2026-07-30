import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Users, Globe, MessageCircle, MessageSquare,
  Key, Share2, MapPin, Star,
  ChevronDown, ExternalLink,
} from "lucide-react";

// ── design tokens ───────────────────────────────────────────────────────
const GOLD       = "#C9A84C";
const GOLD_HOVER = "#D4B85A";
const GOLD_GLOW  = "rgba(201,168,76,0.15)";
const GOLD_SUB   = "rgba(201,168,76,0.06)";
const BG_PRI     = "#0A0A0A";
const BG_SURF    = "#141412";
const BG_RAISED  = "#1C1C18";
const TXT        = "#FFFFFF";
const TXT_MUTED  = "#8B8578";
const TXT_DIM    = "#5A5548";
const CBORDER    = "rgba(201,168,76,0.12)";
const MBW_WA     = "https://wa.me/5514998762080";

// ── fonts ───────────────────────────────────────────────────────────────
const FONT_DISPLAY = "'Playfair Display', Georgia, serif";
const FONT_BODY    = "'DM Sans', 'Inter', system-ui, sans-serif";
const FONT_ACCENT  = "'Cormorant Garamond', Georgia, serif";

// ── team data ───────────────────────────────────────────────────────────
const teamMembers = [
  { name: "Roberta Venanzoni",       specialty: "Pilates",                                photo: "/assets/equipe/beta-pilates.png",         pos: "center center" },
  { name: "Beatriz Azevedo",         specialty: "Fisioterapia e Reabilitação",            photo: "/assets/equipe/beatriz-azevedo.png",      pos: "center top"    },
  { name: "Mariana Guedes",          specialty: "Psicoterapia Infantil",                  photo: "/assets/equipe/mariana-guedes.png",       pos: "center center" },
  { name: "Dra. Erika Okada",        specialty: "Otorrinolaringologia",                   photo: "/assets/equipe/erika-okada.png",          pos: "center center" },
  { name: "Dra. Maria Cláudia Belei",specialty: "Médica Focada em Geriatria",             photo: "/assets/equipe/maria-claudia-belei.png",  pos: "center top"    },
  { name: "Dr. Pedro Tosi",          specialty: "Médico Focado em Ortopedia",             photo: "/assets/equipe/pedro-tosi.png",           pos: "center center" },
  { name: "Lígia Picinin",           specialty: "Enfermagem Estética",                    photo: "/assets/equipe/ligia-picinin.png",        pos: "center top"    },
  { name: "Márcio Magnani",          specialty: "Nutricionista",                          photo: "/assets/equipe/marcio-magnani.png",       pos: "center top"    },
  { name: "Halina",                  specialty: "Nutricionista",                          photo: "/assets/equipe/halina.png",               pos: "center center" },
  { name: "Dr. Rafael Malfaré",      specialty: "Osteopatia",                             photo: "/assets/equipe/rafael-malfara.png",       pos: "center top"    },
  { name: "Dr. Luiz Felipe",         specialty: "Cirurgião Dentista Focado em Estética",  photo: "/assets/equipe/luiz-felipe.png",          pos: "80% top"       },
  { name: "Dra. Lorena Bravo",       specialty: "Cirurgiã Dentista",                      photo: "/assets/equipe/lorena-bravo.png",         pos: "center top"    },
  { name: "Sthefania Lorenzetti",    specialty: "Psicologia",                             photo: "/assets/equipe/sthefania-lorenzetti.png", pos: "center top"    },
  { name: "João Pedro Diniz",        specialty: "Assessor Jurídico MBW",                  photo: "/assets/equipe/joao-pedro-diniz.png",     pos: "center top"    },
];

// ── SVG brand icons ─────────────────────────────────────────────────────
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

// ── team card (grid) ────────────────────────────────────────────────────
function TeamCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <motion.a
      href={MBW_WA}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: "none" }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, boxShadow: `0 8px 24px ${GOLD_GLOW}` }}
      whileTap={{ scale: 0.98 }}
    >
      <div style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}>
        {/* square photo */}
        <div style={{ position: "relative", width: "100%", paddingTop: "100%", background: BG_SURF, overflow: "hidden" }}>
          {imgErr ? (
            <div style={{
              position: "absolute", inset: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: `linear-gradient(135deg, ${BG_SURF} 0%, ${BG_RAISED} 100%)`,
            }}>
              <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke={GOLD + "50"} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </div>
          ) : (
            <img
              src={member.photo}
              alt={member.name}
              loading="lazy"
              onError={() => setImgErr(true)}
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover",
                objectPosition: member.pos,
              }}
            />
          )}
        </div>
        {/* info */}
        <div style={{ padding: "10px 12px 12px" }}>
          <p style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 13,
            fontWeight: 600,
            color: TXT,
            margin: 0,
            lineHeight: 1.3,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          } as React.CSSProperties}>
            {member.name}
          </p>
          <p style={{
            fontFamily: FONT_BODY,
            fontSize: 11,
            color: TXT_MUTED,
            margin: "4px 0 0",
            lineHeight: 1.4,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          } as React.CSSProperties}>
            {member.specialty}
          </p>
        </div>
      </div>
    </motion.a>
  );
}

// ── accordion block ─────────────────────────────────────────────────────
function AccordionBlock({
  icon, label, open, onToggle, children,
}: {
  icon: React.ReactNode; label: string;
  open: boolean; onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      style={{
        background: GOLD_SUB,
        backdropFilter: "blur(12px)",
        border: `1px solid ${CBORDER}`,
        borderRadius: 14,
        overflow: "hidden",
      }}
      whileHover={{ borderColor: "rgba(201,168,76,0.22)" }}
      transition={{ duration: 0.2 }}
    >
      <motion.button
        onClick={onToggle}
        whileTap={{ scale: 0.99 }}
        style={{
          width: "100%", minHeight: 52,
          display: "flex", alignItems: "center",
          gap: 12, padding: "0 16px",
          background: "transparent", border: "none",
          cursor: "pointer",
          WebkitTapHighlightColor: "transparent",
        } as React.CSSProperties}
      >
        <span style={{ color: GOLD, display: "flex", flexShrink: 0 }}>{icon}</span>
        <span style={{
          flex: 1, textAlign: "left",
          fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: TXT,
        }}>
          {label}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", flexShrink: 0, color: GOLD }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── link row ────────────────────────────────────────────────────────────
function LinkRow({
  icon, label, sub, href, last = false,
}: {
  icon: React.ReactNode; label: string; sub?: string;
  href?: string; last?: boolean;
}) {
  const inner = (
    <motion.div
      whileHover={{ scale: 1.02, backgroundColor: "rgba(201,168,76,0.05)" }}
      whileTap={{ scale: 0.98 }}
      style={{
        display: "flex", alignItems: "center", gap: 14,
        padding: "13px 16px",
        borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.04)",
        cursor: "pointer",
        minHeight: 48,
        boxSizing: "border-box",
        WebkitTapHighlightColor: "transparent",
      } as React.CSSProperties}
    >
      <span style={{ color: GOLD, display: "flex", flexShrink: 0 }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontFamily: FONT_BODY, fontSize: 13, fontWeight: 500, color: TXT, margin: 0 }}>{label}</p>
        {sub && <p style={{ fontFamily: FONT_BODY, fontSize: 11, color: TXT_MUTED, margin: "2px 0 0" }}>{sub}</p>}
      </div>
      {href && <ExternalLink size={14} style={{ color: GOLD + "80", flexShrink: 0 }} />}
    </motion.div>
  );

  if (!href) return inner;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ display: "block", textDecoration: "none" }}>
      {inner}
    </a>
  );
}

// ── main ────────────────────────────────────────────────────────────────
export default function App() {
  const [logoErr,    setLogoErr]    = useState(false);
  const [fernErr,    setFernErr]    = useState(false);
  const [open,       setOpen]       = useState<string | null>(null);
  const toggle = (id: string) => setOpen(prev => prev === id ? null : id);

  // page load stagger
  const stagger = (i: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] } });

  return (
    <div style={{
      minHeight: "100dvh",
      background: BG_PRI,
      display: "flex",
      justifyContent: "center",
      boxSizing: "border-box",
      paddingBottom: "env(safe-area-inset-bottom, 0px)",
      scrollBehavior: "smooth",
    } as React.CSSProperties}>
      <div style={{
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
        padding: "0 16px 40px",
        boxSizing: "border-box",
      }}>

        {/* ── HEADER ── */}
        <motion.div
          {...stagger(1)}
          style={{
            paddingTop: 28, paddingBottom: 20,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
          }}
        >
          {logoErr ? (
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: 28, fontWeight: 700, color: GOLD, letterSpacing: "0.12em" }}>MBW</span>
          ) : (
            <img
              src="/assets/logo-mbw.png"
              alt="MBW"
              onError={() => setLogoErr(true)}
              style={{ height: 38, width: "auto" }}
            />
          )}
          {/* gold line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: 40, height: 2, background: GOLD, borderRadius: 1 }}
          />
          <span style={{
            fontFamily: FONT_ACCENT,
            fontStyle: "italic",
            fontSize: 14,
            color: TXT_DIM,
            letterSpacing: "0.05em",
          }}>
            Espaço Integrativo
          </span>
        </motion.div>

        {/* ── CARD DESTAQUE — DRA. FERNANDA ── */}
        <motion.div {...stagger(2)} style={{ marginBottom: 12 }}>
          <div style={{
            background: "rgba(201,168,76,0.04)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: 16,
            overflow: "hidden",
            position: "relative",
          }}>
            {/* photo 3:4 */}
            <div style={{ position: "relative", width: "100%", paddingTop: "133.33%", overflow: "hidden" }}>
              {fernErr ? (
                <div style={{
                  position: "absolute", inset: 0,
                  background: `linear-gradient(135deg, #141412, #1C1C18)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke={GOLD + "40"} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </div>
              ) : (
                <img
                  src="/assets/equipe/fernanda-bento.png"
                  alt="Dra. Fernanda Bento"
                  onError={() => setFernErr(true)}
                  style={{
                    position: "absolute", inset: 0,
                    width: "100%", height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                  }}
                />
              )}
              {/* overlay gradient */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(transparent 50%, rgba(0,0,0,0.85))",
              }} />
              {/* text overlay */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                padding: "20px 20px 18px",
              }}>
                <span style={{
                  display: "inline-block",
                  fontFamily: FONT_BODY,
                  fontSize: 10,
                  fontWeight: 600,
                  color: GOLD,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  background: "rgba(201,168,76,0.15)",
                  border: `1px solid ${GOLD}40`,
                  borderRadius: 99,
                  padding: "3px 10px",
                  marginBottom: 8,
                }}>
                  FUNDADORA
                </span>
                <p style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 22,
                  fontWeight: 700,
                  color: TXT,
                  margin: 0,
                  lineHeight: 1.2,
                }}>
                  Dra. Fernanda Bento
                </p>
                <p style={{
                  fontFamily: FONT_ACCENT,
                  fontStyle: "italic",
                  fontSize: 15,
                  color: GOLD,
                  margin: "5px 0 0",
                }}>
                  Harmonização Facial
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── ACCORDIONS ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>

          {/* Nossa Equipe */}
          <motion.div {...stagger(3)}>
            <AccordionBlock
              icon={<Users size={20} strokeWidth={1.75} />}
              label="Nossa Equipe"
              open={open === "equipe"}
              onToggle={() => toggle("equipe")}
            >
              <div style={{ padding: "12px 12px 14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {teamMembers.map((m, i) => (
                  <TeamCard key={m.name} member={m} index={i} />
                ))}
              </div>
            </AccordionBlock>
          </motion.div>

          {/* Fale Conosco */}
          <motion.div {...stagger(4)}>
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
          </motion.div>

          {/* Redes Sociais */}
          <motion.div {...stagger(5)}>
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
          </motion.div>

          {/* Localização e Acesso */}
          <motion.div {...stagger(6)}>
            <AccordionBlock
              icon={<MapPin size={20} strokeWidth={1.75} />}
              label="Localização e Acesso"
              open={open === "local"}
              onToggle={() => toggle("local")}
            >
              <LinkRow
                icon={<MapPin size={20} strokeWidth={1.75} />}
                label="Nossa Localização"
                sub="R. Genésio Gazola, 691 · Chácara Peixe"
                href="https://www.google.com/maps/search/?api=1&query=MBW+Espa%C3%A7o+Integrativo+Santa+Cruz+do+Rio+Pardo"
              />
              <LinkRow
                icon={<Star size={20} strokeWidth={1.75} />}
                label="Avalie a MBW"
                sub="Sua opinião faz a diferença"
                href="https://g.page/r/Cecqd0RoApCcEAE/review"
                last
              />
            </AccordionBlock>
          </motion.div>

        </div>

        {/* ── FOOTER ── */}
        <motion.div
          {...stagger(7)}
          style={{
            marginTop: 36,
            paddingBottom: 32,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <p style={{
            fontFamily: FONT_BODY,
            fontSize: 11,
            color: TXT_DIM,
            letterSpacing: "0.04em",
            margin: 0,
          }}>
            Desenvolvido por
          </p>
          <motion.a
            href="https://aoobamkt.com.br"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ opacity: 0.7 }}
            whileTap={{ scale: 0.96 }}
            style={{ display: "inline-block" }}
          >
            <img src="/assets/logo-aooba.png" alt="AOOBA Mkt" style={{ height: 22, width: "auto", display: "block" }} />
          </motion.a>
        </motion.div>

      </div>

      {/* reduced motion override */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
        * { -webkit-tap-highlight-color: transparent; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
