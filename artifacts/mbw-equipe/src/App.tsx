import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, MessageCircle, Users, Key, Star,
  MapPin, Play, Globe, ChevronDown, ExternalLink,
} from "lucide-react";

const MBW_WA = "https://wa.me/5514998762080";

const team = [
  {
    name: "Beta Pilates (Roberta Venanzoni)",
    specialty: "Pilates",
    photo: "/assets/equipe/beta-pilates.png",
    objectPosition: "center center", // ajustar após upload da foto real
  },
  {
    name: "Beatriz Azevedo",
    specialty: "Fisioterapia e Reabilitação",
    photo: "/assets/equipe/beatriz-azevedo.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
  {
    name: "Mariana Guedes",
    specialty: "Psicóloga / Neuropsicóloga",
    photo: "/assets/equipe/mariana-guedes.png",
    objectPosition: "center center", // ajustar após upload da foto real
  },
  {
    name: "Pedro Tosi",
    specialty: "Ortopedista",
    photo: "/assets/equipe/pedro-tosi.png",
    objectPosition: "center center", // ajustar após upload da foto real
  },
  {
    name: "Maria Cláudia Belei",
    specialty: "Geriatra",
    photo: "/assets/equipe/maria-claudia-belei.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
  {
    name: "Ligia",
    specialty: "Enfermagem",
    photo: "/assets/equipe/ligia.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
  {
    name: "Dra. Erika Okada",
    specialty: "Otorrinolaringologista",
    photo: "/assets/equipe/erika-okada.png",
    objectPosition: "center center", // ajustar após upload da foto real
  },
  {
    name: "Márcio Magnani",
    specialty: "Nutricionista · Mediterraneum Nutrition",
    photo: "/assets/equipe/marcio-magnani.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
  {
    name: "Halina",
    specialty: "Nutricionista",
    photo: "/assets/equipe/halina.png",
    objectPosition: "center center", // ajustar após upload da foto real
  },
  {
    name: "Rafael Malfarà",
    specialty: "Osteopata",
    photo: "/assets/equipe/rafael-malfara.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
  {
    name: "Luiz Felipe",
    specialty: "Dentista Estético",
    photo: "/assets/equipe/luiz-felipe.png",
    objectPosition: "80% top", // ajustar após upload da foto real
  },
  {
    name: "Dra. Lorena Bravo",
    specialty: "Dentista",
    photo: "/assets/equipe/lorena-bravo.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
  {
    name: "Sthefania Lorenzetti",
    specialty: "Psicóloga",
    photo: "/assets/equipe/sthefania-lorenzetti.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
  {
    name: "João Pedro Diniz",
    specialty: "Advogado MBW",
    photo: "/assets/equipe/joao-pedro-diniz.png",
    objectPosition: "center top", // ajustar após upload da foto real
  },
];

function SquareAvatar({
  photo,
  name,
  objectPosition,
  size = "md",
  borderColor = "#C9A84C",
}: {
  photo: string | null;
  name: string;
  objectPosition: string;
  size?: "lg" | "md";
  borderColor?: string;
}) {
  const [err, setErr] = useState(false);
  const dim = size === "lg" ? "96px" : "56px";
  const iconSize = size === "lg" ? 36 : 22;
  const showFallback = !photo || err;

  return (
    <div
      style={{
        width: dim,
        height: dim,
        minWidth: dim,
        borderRadius: "12px",
        border: `2px solid ${borderColor}`,
        background: showFallback ? `${borderColor}1A` : "#111",
        color: borderColor,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        aspectRatio: "1/1",
      }}
    >
      {showFallback ? (
        <User size={iconSize} strokeWidth={1.5} />
      ) : (
        <img
          src={photo}
          alt={name}
          onError={() => setErr(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
          }}
        />
      )}
    </div>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function ActionTile({
  icon,
  label,
  subtitle,
  href,
  disabled = false,
  onClick,
  rightEl,
  isOpen,
}: {
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  href?: string;
  disabled?: boolean;
  onClick?: () => void;
  rightEl?: React.ReactNode;
  isOpen?: boolean;
}) {
  const inner = (
    <div
      className="w-full flex items-center gap-4 bg-[#111] border border-[#222] rounded-2xl px-5 py-4 transition-colors duration-300"
      style={disabled ? { opacity: 0.55, pointerEvents: "none", cursor: "default" } : {}}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: "rgba(201,168,76,0.10)", color: "#C9A84C" }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-serif text-[15px] font-medium text-white leading-tight">{label}</p>
        {subtitle && (
          <p className="font-sans text-xs mt-0.5" style={{ color: "#888" }}>{subtitle}</p>
        )}
      </div>
      {rightEl ?? (
        <ChevronDown
          size={16}
          style={{ color: "rgba(201,168,76,0.5)", flexShrink: 0 }}
          className={`transition-transform duration-300 ${isOpen ? "rotate-0" : "-rotate-90"}`}
        />
      )}
    </div>
  );

  if (disabled) return inner;

  if (onClick) {
    return (
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className="w-full text-left"
      >
        {inner}
      </motion.button>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className="block w-full"
    >
      {inner}
    </motion.a>
  );
}

export default function App() {
  const [teamOpen, setTeamOpen] = useState(false);
  const [mbwLogoErr, setMbwLogoErr] = useState(false);

  return (
    <div
      className="min-h-[100dvh] w-full flex justify-center"
      style={{ background: "#0A0A0A", color: "#fff" }}
    >
      <div className="w-full max-w-[480px] px-5 pt-10 pb-16 flex flex-col gap-4">

        {/* HEADER — Logo MBW */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-4"
        >
          {mbwLogoErr ? (
            <span className="font-serif text-3xl font-bold tracking-widest" style={{ color: "#C9A84C" }}>MBW</span>
          ) : (
            <img
              src="/assets/logo-mbw.png"
              alt="MBW"
              onError={() => setMbwLogoErr(true)}
              style={{ height: "48px", width: "auto" }}
            />
          )}
        </motion.div>

        {/* SEÇÃO 1 — Dra. Fernanda Bento */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full rounded-2xl p-5 flex flex-col items-center text-center relative overflow-hidden group"
          style={{
            background: "#0f1510",
            border: "1px solid rgba(97,122,106,0.45)",
          }}
        >
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(97,122,106,0.25) 0%, transparent 70%)" }}
          />

          <div className="relative z-10 flex flex-col items-center gap-4 w-full">
            <SquareAvatar
              photo="/assets/equipe/fernanda-bento.png"
              name="Dra. Fernanda Bento"
              objectPosition="center top" // ajustar após upload da foto real
              size="lg"
              borderColor="#617A6A"
            />

            <div>
              <h2 className="font-serif text-xl font-semibold text-white">Dra. Fernanda Bento</h2>
              <p className="font-sans text-sm mt-1" style={{ color: "#888" }}>Fundadora · Método Iceberg</p>
            </div>

            <div className="flex flex-col gap-2 w-full">
              <motion.a
                href="https://drafernandabento.com.br"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-sans text-sm font-medium text-white"
                style={{ background: "#617A6A" }}
              >
                <Globe size={16} />
                <span>Site Pessoal</span>
              </motion.a>

              <motion.a
                href="#" // TODO: inserir URL do canal YouTube da Dra. Fernanda
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-sans text-sm font-medium text-white"
                style={{ background: "#617A6A" }}
              >
                <Play size={16} />
                <span>Canal no YouTube</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* SEÇÃO 2 — Nossa Equipe (accordion) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <ActionTile
            icon={<Users size={20} strokeWidth={1.75} />}
            label="Nossa Equipe"
            onClick={() => setTeamOpen((v) => !v)}
            isOpen={teamOpen}
          />

          <AnimatePresence initial={false}>
            {teamOpen && (
              <motion.div
                key="team-list"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                style={{ overflow: "hidden" }}
              >
                <div className="flex flex-col gap-2 pt-2">
                  {team.map((pro, i) => (
                    <motion.a
                      key={i}
                      href={MBW_WA}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      whileHover={{ scale: 1.01, borderColor: "rgba(201,168,76,0.4)" }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors duration-200"
                      style={{ background: "#111", border: "1px solid #1e1e1e" }}
                    >
                      <SquareAvatar
                        photo={pro.photo}
                        name={pro.name}
                        objectPosition={pro.objectPosition}
                        size="md"
                        borderColor="#C9A84C"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-[14px] font-medium text-white truncate">{pro.name}</p>
                        <p className="font-sans text-[11px] mt-0.5 truncate" style={{ color: "#888" }}>{pro.specialty}</p>
                      </div>
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
                      >
                        <WhatsAppIcon size={15} />
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* SEÇÃO 3 — Locação de Salas */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <ActionTile
            icon={<Key size={20} strokeWidth={1.75} />}
            label="Locação de Salas"
            subtitle="Conheça nossos espaços e agende uma visita"
            href="https://wa.me/5514996886820?text=Ol%C3%A1%20Jo%C3%A3o%20Weyne%2C%20tudo%20bem%3F%20Tenho%20interesse%20em%20realizar%20uma%20visita%20para%20conhecer%20as%20salas%20dispon%C3%ADveis%20na%20MBW."
            rightEl={<ExternalLink size={14} style={{ color: "rgba(201,168,76,0.5)", flexShrink: 0 }} />}
          />
        </motion.div>

        {/* SEÇÃO 4 — Avalie a MBW */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.21 }}>
          <ActionTile
            icon={<Star size={20} strokeWidth={1.75} />}
            label="Avalie a MBW"
            subtitle="Sua opinião faz a diferença"
            href="https://share.google/XI6XsOocLyk752OKs"
            rightEl={<ExternalLink size={14} style={{ color: "rgba(201,168,76,0.5)", flexShrink: 0 }} />}
          />
        </motion.div>

        {/* SEÇÃO 5 — Contatos */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="flex flex-col gap-2"
        >
          <ActionTile
            icon={<WhatsAppIcon size={20} />}
            label="WhatsApp MBW"
            href={`${MBW_WA}?text=Ol%C3%A1%2C%20tudo%20bem%3F%20Vim%20pelo%20Linktree%21`}
            rightEl={<ExternalLink size={14} style={{ color: "rgba(201,168,76,0.5)", flexShrink: 0 }} />}
          />
          <ActionTile
            icon={<FacebookIcon size={20} />}
            label="Facebook"
            href="https://www.facebook.com/profile.php?id=61571126841002"
            rightEl={<ExternalLink size={14} style={{ color: "rgba(201,168,76,0.5)", flexShrink: 0 }} />}
          />
        </motion.div>

        {/* SEÇÃO 6 — Nossa Localização */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.27 }}>
          <ActionTile
            icon={<MapPin size={20} strokeWidth={1.75} />}
            label="Nossa Localização"
            href="https://maps.app.goo.gl/WXvr54oNYjAHDz6"
            rightEl={<ExternalLink size={14} style={{ color: "rgba(201,168,76,0.5)", flexShrink: 0 }} />}
          />
        </motion.div>

        {/* SEÇÃO 7 — Como Chegar (em breve) */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.30 }}>
          <ActionTile
            icon={<Play size={20} strokeWidth={1.75} />}
            label="Como Chegar"
            subtitle="Vídeo em breve"
            disabled
          />
        </motion.div>

        {/* SEÇÃO 8 — Nosso Site (em breve) */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.33 }}>
          <ActionTile
            icon={<Globe size={20} strokeWidth={1.75} />}
            label="Nosso Site"
            subtitle="Em desenvolvimento"
            disabled
          />
        </motion.div>

        {/* RODAPÉ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-2 mt-8"
        >
          <span className="font-sans text-[11px] tracking-wider uppercase" style={{ color: "rgba(201,168,76,0.35)" }}>
            Desenvolvido por
          </span>
          <a
            href="https://aoobamkt.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity duration-300 hover:opacity-75"
          >
            <img src="/assets/logo-aooba.png" alt="AOOBA Mkt" style={{ height: "28px", width: "auto" }} />
          </a>
        </motion.div>

      </div>
    </div>
  );
}
