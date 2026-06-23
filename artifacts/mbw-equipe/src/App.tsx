import { useState } from "react";
import { motion } from "framer-motion";
import { User, MessageCircle, ArrowLeft } from "lucide-react";

const fernanda = {
  name: "Dra. Fernanda Bento",
  specialty: "Fundadora · Método Iceberg",
  link: "https://wa.me/5514998816810",
  photo: "/assets/equipe/fernanda-bento.png",
  // object-position: center center works well for this centered desk portrait
  objectPosition: "center center",
};

const professionals = [
  {
    name: "Dr. Thiago Viana",
    specialty: "Nutricionista",
    link: "https://wa.me/5514998220707",
    photo: "/assets/equipe/thiago-viana.jpg",
    // object-position: center top — portrait in warm office with gold light fixtures
    objectPosition: "center top",
  },
  {
    name: "Márcio Magnani",
    specialty: "Nutricionista · Mediterraneum Nutrition",
    link: "https://wa.me/5514991758101",
    photo: "/assets/equipe/marcio-magnani.jpg",
    // object-position: center top — close crop, head at top
    objectPosition: "center top",
  },
  {
    name: "Beta Pilates (Roberta Venanzoni)",
    specialty: "Pilates",
    link: "https://wa.me/5514997812428",
    photo: "/assets/equipe/beta-pilates.png",
    // object-position: center center — natural selfie framing
    objectPosition: "center center",
  },
  {
    name: "Beatriz Azevedo",
    specialty: "Fisioterapia e Reabilitação",
    link: "https://wa.me/5514997728799",
    photo: "/assets/equipe/beatriz-azevedo.jpg",
    // object-position: center top — head in upper third
    objectPosition: "center top",
  },
  {
    name: "Mariana Guedes",
    specialty: "Psicóloga / Neuropsicóloga",
    link: "https://wa.me/5514997050057",
    photo: "/assets/equipe/mariana-guedes.jpg",
    // object-position: center center — relaxed seated portrait
    objectPosition: "center center",
  },
  {
    name: "Halina",
    specialty: "Nutricionista",
    link: "https://wa.me/5514997252212",
    photo: "/assets/equipe/ligia.jpg",
    // object-position: center top — Halina, foto foi identificada com nome trocado
    objectPosition: "center top",
  },
  {
    name: "Pedro Tosi",
    specialty: "Ortopedista",
    link: "https://wa.me/5514996212577",
    photo: "/assets/equipe/pedro-tosi.png",
    // object-position: center center — man in navy blazer, centered portrait
    objectPosition: "center center",
  },
  {
    name: "Maria Cláudia Belei",
    specialty: "Geriatra",
    link: "https://wa.me/5514996271773",
    photo: "/assets/equipe/maria-claudia-belei.png",
    // object-position: center top — standard professional headshot
    objectPosition: "center top",
  },
  {
    name: "Laura",
    specialty: "Esteticista",
    link: "https://wa.me/5514991322260",
    photo: "/assets/equipe/laura.jpg",
    // object-position: center center — relaxed at table, face well centered
    objectPosition: "center center",
  },
  {
    name: "Rafael Malfarà",
    specialty: "Osteopata",
    link: "https://wa.me/5511972105473",
    photo: "/assets/equipe/rafael-malfara.png",
    // object-position: center top — classic headshot with background bokeh
    objectPosition: "center top",
  },
  {
    name: "Luiz Felipe",
    specialty: "Dentista Estético",
    link: "https://wa.me/5514996598687",
    photo: "/assets/equipe/luiz-felipe.png",
    // object-position: 80% top — 3/4 profile view, face is to the right
    objectPosition: "80% top",
  },
  {
    name: "Ligia",
    specialty: "Enfermagem",
    link: "https://wa.me/5514996217581",
    photo: "/assets/equipe/halina.png",
    // object-position: center top — Ligia, foto foi identificada com nome trocado
    objectPosition: "center top",
  },
  {
    name: "Dra. Lorena Bravo",
    specialty: "Dentista",
    link: "https://wa.me/5514996346968",
    photo: "/assets/equipe/lorena-bravo.jpg",
    // object-position: center top — standing in clinical setting
    objectPosition: "center top",
  },
  {
    name: "Dra. Erika Okada",
    specialty: "Otorrinolaringologista",
    link: "https://wa.me/5514997092317",
    photo: "/assets/equipe/erika-okada.jpg",
    // object-position: center center — warm candlelit portrait, face centered
    objectPosition: "center center",
  },
  {
    name: "João Pedro Diniz",
    specialty: "Advogado MBW",
    link: "https://wa.me/5514996365510",
    photo: "/assets/equipe/joao-pedro-diniz.jpg",
    // object-position: center top — seated formal portrait, head at top
    objectPosition: "center top",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

function AvatarCircle({
  photo,
  name,
  objectPosition,
  size = "lg",
  borderColor = "#C9A84C",
}: {
  photo: string | null;
  name: string;
  objectPosition: string;
  size?: "lg" | "sm";
  borderColor?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const dim = size === "lg" ? "w-20 h-20" : "w-12 h-12";
  const iconSize = size === "lg" ? 32 : 20;
  const showFallback = !photo || imgError;

  return (
    <div
      className={`${dim} rounded-full shrink-0 overflow-hidden flex items-center justify-center`}
      style={{
        border: `2px solid ${borderColor}`,
        background: showFallback ? `${borderColor}1A` : undefined,
        color: borderColor,
      }}
    >
      {showFallback ? (
        <User size={iconSize} strokeWidth={1.5} />
      ) : (
        <img
          src={photo}
          alt={name}
          onError={() => setImgError(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            /* REVISAR: ajustar objectPosition individualmente após upload das fotos reais,
               para garantir que nenhum rosto fique cortado */
            objectPosition,
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  const [mbwLogoError, setMbwLogoError] = useState(false);

  return (
    <div className="min-h-[100dvh] w-full bg-[#0A0A0A] text-white selection:bg-[#C9A84C] selection:text-black flex justify-center">
      <div className="w-full max-w-[480px] px-6 py-12 flex flex-col items-center">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full text-center mb-10"
        >
          <div className="flex justify-center mb-6">
            {mbwLogoError ? (
              <div className="inline-block border border-[#C9A84C]/30 p-4 rounded-full bg-[#C9A84C]/5">
                <h1 className="font-serif text-3xl font-semibold tracking-wider text-[#C9A84C]">MBW</h1>
              </div>
            ) : (
              <img
                src="/assets/logo-mbw.png"
                alt="MBW"
                onError={() => setMbwLogoError(true)}
                style={{ height: "48px", width: "auto" }}
              />
            )}
          </div>
          <h2 className="font-serif text-2xl font-medium text-white mb-3">Nossa Equipe de Especialistas</h2>
          <p className="font-sans text-sm text-[#888888] max-w-[280px] mx-auto leading-relaxed">
            Toque para conversar direto no WhatsApp com o profissional.
          </p>
        </motion.div>

        {/* Featured Hero Card - Dra. Fernanda Bento */}
        <motion.a
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(97, 122, 106, 0.2)" }}
          whileTap={{ scale: 0.98 }}
          href={fernanda.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#111] border border-[#617A6A]/40 rounded-2xl p-6 mb-8 flex flex-col items-center text-center relative overflow-hidden group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#617A6A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="mb-4 relative z-10">
            <AvatarCircle
              photo={fernanda.photo}
              name={fernanda.name}
              objectPosition={fernanda.objectPosition}
              size="lg"
              borderColor="#617A6A"
            />
          </div>

          <h3 className="font-serif text-2xl font-medium text-white mb-1 relative z-10">{fernanda.name}</h3>
          <p className="font-sans text-sm text-[#888888] mb-6 relative z-10">{fernanda.specialty}</p>

          <div className="w-full bg-[#617A6A] hover:bg-[#526859] transition-colors text-white py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 font-medium text-sm relative z-10">
            <MessageCircle size={18} />
            <span>Conversar no WhatsApp</span>
          </div>
        </motion.a>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full flex items-center gap-4 mb-8"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#222]" />
          <div className="w-1.5 h-1.5 rotate-45 bg-[#C9A84C]/50" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#222]" />
        </motion.div>

        {/* Regular Professionals List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="w-full flex flex-col gap-3"
        >
          {professionals.map((pro, idx) => (
            <motion.a
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.01, borderColor: "rgba(201, 168, 76, 0.4)", backgroundColor: "rgba(17, 17, 17, 1)" }}
              whileTap={{ scale: 0.99 }}
              href={pro.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#111111]/80 border border-[#222222] rounded-xl p-4 flex items-center gap-4 group transition-colors duration-300"
            >
              <AvatarCircle
                photo={pro.photo}
                name={pro.name}
                objectPosition={pro.objectPosition}
                size="sm"
                borderColor="#C9A84C"
              />

              <div className="flex-1 min-w-0">
                <h4 className="font-serif text-base font-medium text-white truncate group-hover:text-[#C9A84C] transition-colors duration-300">
                  {pro.name}
                </h4>
                <p className="font-sans text-xs text-[#888888] truncate mt-0.5">
                  {pro.specialty}
                </p>
              </div>

              <div className="shrink-0 w-8 h-8 rounded-full bg-[#222] flex items-center justify-center text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-black transition-colors duration-300">
                <MessageCircle size={16} strokeWidth={2} />
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="w-full mt-16 flex flex-col items-center gap-8"
        >
          <a
            href="https://maps.app.goo.gl/ZFv2bKcPKfknYEEDA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#C9A84C] hover:text-white transition-colors duration-300 text-sm font-medium border-b border-transparent hover:border-white pb-0.5"
          >
            <ArrowLeft size={16} />
            <span>Conheça o espaço MBW</span>
          </a>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#C9A84C]/40 tracking-wider font-sans uppercase">
              Desenvolvido por
            </span>
            <a
              href="https://aoobamkt.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 hover:opacity-75 hover:scale-105"
            >
              <img
                src="/assets/logo-aooba.png"
                alt="AOOBA Mkt"
                style={{ height: "32px", width: "auto" }}
              />
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
