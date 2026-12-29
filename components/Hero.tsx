import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

// Define local component aliases for Three.js intrinsic elements to avoid JSX type errors
const AmbientLight = 'ambientLight' as any;
const DirectionalLight = 'directionalLight' as any;

const BackgroundVisual = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
      <Canvas>
        <AmbientLight intensity={1} />
        <DirectionalLight position={[10, 10, 5]} intensity={2} />
        <Suspense fallback={null}>
          <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.8}>
            <Sphere args={[1.6, 64, 64]} position={[2.8, 0.2, 0]}>
              <MeshDistortMaterial
                color="#136dec"
                speed={3}
                distort={0.35}
              />
            </Sphere>
          </Float>
        </Suspense>
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};

const credentials = [
  { icon: 'workspace_premium', label: 'Quinto Superior' },
  { icon: 'verified_user', label: 'Certificaciones Cisco' },
  { icon: 'hub', label: 'Digital Architecture' },
  { icon: 'troubleshoot', label: 'Diagnóstico & Optimización' },
];

const Hero: React.FC = () => {
  const [cvLink, setCvLink] = React.useState('https://drive.google.com/drive/folders/1R6oFeoR-65Gh0DsZZB69O790z0MLYSKw?usp=sharing');
  const [certsFolderLink, setCertsFolderLink] = React.useState('https://drive.google.com/drive/folders/1BFiPUtz5ASF2YF3Yvbrau53uua3M92_N?usp=sharing');

  React.useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/settings');
        if (response.ok) {
          const settings = await response.json();
          if (settings.cv_link) setCvLink(settings.cv_link);
          if (settings.certifications_folder_link) setCertsFolderLink(settings.certifications_folder_link);
        }
      } catch (err) {
        console.error("Error fetching settings:", err);
      }
    };
    fetchSettings();
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-dark-bg"
    >
      {/* Atmospheric background glows & subtle grid */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-primary-500/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[620px] h-[620px] rounded-full bg-blue-600/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #93c5fd 1px, transparent 1px), linear-gradient(to bottom, #93c5fd 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
          }}
        />
      </div>

      <BackgroundVisual />

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center z-10 w-full">
        {/* Left column: Copy & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col gap-7"
        >
          <div className="flex flex-col gap-5">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-sm w-fit shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span className="text-[11px] font-semibold text-slate-200 uppercase tracking-[0.16em]">
                Disponible para trabajar
              </span>
            </div>

            {/* Headline */}
            <h1 className="max-w-2xl leading-[1.06] tracking-tight">
              <span className="block text-5xl sm:text-6xl xl:text-[68px] font-black bg-gradient-to-r from-white via-blue-100 to-primary-400 bg-clip-text text-transparent">
                DC Technology
              </span>
              <span className="block text-xl sm:text-2xl md:text-[26px] font-semibold text-slate-200 mt-3 tracking-tight">
                Soporte, Soluciones TI & Digital Architecture
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
              Soluciones técnicas confiables para optimizar equipos, automatizar procesos, proteger información crítica y respaldar la toma de decisiones.
            </p>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={cvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 h-13 py-3.5 px-7 rounded-xl bg-gradient-to-r from-primary-500 to-blue-600 hover:from-primary-600 hover:to-blue-700 text-white text-sm sm:text-base font-semibold transition-all shadow-xl shadow-primary-500/25 ring-1 ring-white/15 hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined text-[20px]">download</span>
              Descargar CV
            </a>
            <a
              href={certsFolderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 h-13 py-3.5 px-7 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/20 backdrop-blur-sm text-white text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined text-[20px] text-primary-400">verified</span>
              Ver Certificaciones
            </a>
          </div>

          {/* Credentials strip */}
          <div className="flex flex-wrap gap-2.5 pt-6 border-t border-white/[0.08] max-w-xl">
            {credentials.map((cred) => (
              <div
                key={cred.label}
                className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-primary-500/35 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-primary-400">
                  {cred.icon}
                </span>
                <span className="text-[11px] font-semibold text-slate-200 uppercase tracking-[0.06em]">
                  {cred.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right column: Glassmorphic visual showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex lg:col-span-5 justify-end relative"
        >
          {/* Ambient glow behind card */}
          <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-primary-500/20 via-blue-500/10 to-cyan-400/15 blur-3xl opacity-80" />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[460px] aspect-square rounded-3xl p-2 bg-gradient-to-br from-white/15 via-white/5 to-transparent border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#0f1722] border border-white/[0.06] flex items-center justify-center">
              <img
                src="/hero-visual.svg"
                alt="Arquitectura digital, automatizaciones, soporte TI y analítica de proyectos"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <motion.a
        href="#sobre-mi"
        aria-label="Desplazar a la sección Sobre mí"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="hidden md:flex flex-col items-center gap-1 absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-primary-400 transition-colors z-10"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Explorar</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="material-symbols-outlined text-[20px]"
        >
          expand_more
        </motion.span>
      </motion.a>
    </section>
  );
};

export default Hero;
