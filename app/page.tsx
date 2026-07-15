'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Scale,
  Users,
  Building2,
  FolderLock,
  FileText,
  Briefcase,
  TrendingUp,
  MapPin,
  Mail,
  Phone,
  Instagram,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
  Award,
  ChevronLeft,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Lock,
  Clock
} from 'lucide-react';

// Hero image generated dynamically
import heroLawFirm from '@/src/assets/images/hero_law_firm_1784120488725.jpg';

// Real logo component replicating the uploaded luxury corporate badge with high-contrast gold and navy
function LogoReal({ className = "w-12 h-12", variant = "full" }: { className?: string; variant?: "icon" | "full" }) {
  if (variant === "icon") {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="iconBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e2d42" />
            <stop offset="100%" stopColor="#08101a" />
          </radialGradient>
          <linearGradient id="goldGradIcon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFEFA6" />
            <stop offset="35%" stopColor="#DF9119" />
            <stop offset="70%" stopColor="#B47310" />
            <stop offset="100%" stopColor="#6C390B" />
          </linearGradient>
          <filter id="goldShadowIcon" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.8" filter-units="userSpaceOnUse" />
          </filter>
        </defs>
        
        {/* Circle backdrop */}
        <circle cx="100" cy="100" r="92" fill="url(#iconBg)" stroke="url(#goldGradIcon)" strokeWidth="3" />
        <circle cx="100" cy="100" r="84" stroke="url(#goldGradIcon)" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.6" />
        
        {/* Intertwined AJP Monogram in Georgia/Times */}
        <g filter="url(#goldShadowIcon)">
          {/* A */}
          <text x="52" y="118" fontFamily="Georgia, 'Times New Roman', serif" fontSize="58" fontWeight="bold" fontStyle="italic" fill="url(#goldGradIcon)">A</text>
          {/* J */}
          <text x="84" y="132" fontFamily="Georgia, 'Times New Roman', serif" fontSize="68" fontWeight="bold" fontStyle="italic" fill="url(#goldGradIcon)">J</text>
          {/* P */}
          <text x="120" y="118" fontFamily="Georgia, 'Times New Roman', serif" fontSize="58" fontWeight="bold" fontStyle="italic" fill="url(#goldGradIcon)">P</text>
        </g>
        
        {/* Small sparkle */}
        <path d="M100,28 Q102,28 102,26 Q102,28 104,28 Q102,28 102,30 Q102,28 100,28" fill="url(#goldGradIcon)" />
      </svg>
    );
  }

  // Full rectangular luxury badge
  return (
    <svg viewBox="0 0 500 275" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="fullBg" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#1a2e4c" />
          <stop offset="100%" stopColor="#050a12" />
        </radialGradient>
        <linearGradient id="goldGradFull" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2BF" />
          <stop offset="30%" stopColor="#E5A93B" />
          <stop offset="50%" stopColor="#FFF9E0" />
          <stop offset="75%" stopColor="#B27415" />
          <stop offset="100%" stopColor="#8C5106" />
        </linearGradient>
        <filter id="goldShadowFull" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="1" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.8" filter-units="userSpaceOnUse" />
        </filter>
        <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.9" filter-units="userSpaceOnUse" />
        </filter>
      </defs>

      {/* Main Card with elegant gold bevel border */}
      <rect x="15" y="15" width="470" height="245" rx="18" fill="url(#fullBg)" stroke="url(#goldGradFull)" strokeWidth="2.5" filter="url(#cardShadow)" />
      {/* Nested internal thin gold guideline */}
      <rect x="22" y="22" width="456" height="231" rx="15" stroke="url(#goldGradFull)" strokeWidth="0.6" fill="none" opacity="0.4" />

      {/* Intertwined AJP monogram */}
      <g filter="url(#goldShadowFull)">
        {/* A */}
        <text x="182" y="112" fontFamily="Georgia, 'Times New Roman', serif" fontSize="76" fontWeight="bold" fontStyle="italic" fill="url(#goldGradFull)">A</text>
        {/* J */}
        <text x="224" y="128" fontFamily="Georgia, 'Times New Roman', serif" fontSize="88" fontWeight="bold" fontStyle="italic" fill="url(#goldGradFull)">J</text>
        {/* P */}
        <text x="272" y="112" fontFamily="Georgia, 'Times New Roman', serif" fontSize="76" fontWeight="bold" fontStyle="italic" fill="url(#goldGradFull)">P</text>
      </g>

      {/* Corporate Typography */}
      <text x="250" y="162" fontFamily="Georgia, 'Times New Roman', serif" fontSize="21" fontWeight="bold" letterSpacing="4" fill="url(#goldGradFull)" textAnchor="middle" filter="url(#goldShadowFull)">ALIANZA JUSTA</text>
      <text x="250" y="184" fontFamily="Georgia, 'Times New Roman', serif" fontSize="15.5" fontWeight="bold" letterSpacing="2.5" fill="url(#goldGradFull)" textAnchor="middle" filter="url(#goldShadowFull)">JURÍDICA & PATRIMONIAL</text>
      <text x="250" y="204" fontFamily="Georgia, 'Times New Roman', serif" fontSize="11" fontWeight="normal" letterSpacing="8" fill="url(#goldGradFull)" textAnchor="middle" opacity="0.95">FIRMA</text>

      {/* Double line banner enclosing italicized slogan */}
      <line x1="125" y1="214" x2="375" y2="214" stroke="url(#goldGradFull)" strokeWidth="1" opacity="0.8" />
      <text x="250" y="228" fontFamily="Georgia, 'Times New Roman', serif" fontSize="10" fontStyle="italic" fill="url(#goldGradFull)" textAnchor="middle" letterSpacing="0.5">Su firma de confianza en Derecho y Patrimonio</text>
      <line x1="125" y1="237" x2="375" y2="237" stroke="url(#goldGradFull)" strokeWidth="1" opacity="0.8" />

      {/* Corner Sparkles */}
      {/* Bottom Right Sparkle */}
      <path d="M430,225 Q433,225 433,222 Q433,225 436,225 Q433,225 433,228 Q433,225 430,225" fill="url(#goldGradFull)" />
      {/* Top Left Sparkle */}
      <path d="M60,50 Q62,50 62,48 Q62,50 64,50 Q62,50 62,52 Q62,50 60,50" fill="url(#goldGradFull)" opacity="0.7" />
    </svg>
  );
}

// Complete logo lockup containing typography and slogan as shown on the real logo image
function LogoLockup({ className = "max-w-sm" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {/* Floating Emblem */}
      <LogoReal className="w-28 h-28 mb-4 drop-shadow-xl animate-float" />
      
      {/* Elegant Serif Font Branding */}
      <h2 className="text-2xl sm:text-3xl font-serif font-semibold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-500 uppercase">
        ALIANZA JUSTA
      </h2>
      
      {/* Divider line with Diamond shape */}
      <div className="flex items-center justify-center w-full my-2.5 space-x-3">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-gold-500/40 to-gold-500/70 flex-1" />
        <span className="text-gold-400 text-xs transform rotate-45">◆</span>
        <div className="h-[1px] bg-gradient-to-l from-transparent via-gold-500/40 to-gold-500/70 flex-1" />
      </div>

      {/* Spaced Subtitle */}
      <p className="text-[11px] sm:text-xs tracking-[0.25em] font-medium font-serif text-slate-100 uppercase">
        JURÍDICA & PATRIMONIAL
      </p>

      {/* Line with flourish */}
      <div className="flex items-center justify-center w-8 my-1 text-gold-500 text-xs">
        <span className="transform rotate-45">◆</span>
      </div>

      {/* Italian style elegant tagline */}
      <p className="text-xs sm:text-sm font-sans text-gold-200/90 font-light italic leading-normal">
        Gestión inmobiliaria y respaldo jurídico.
      </p>
    </div>
  );
}

// Service list matching the real portfolio
const SERVICES = [
  {
    id: 1,
    title: 'Derecho Civil & Obligaciones',
    icon: Scale,
    short: 'Asesoría, contratos complejos y litigios contractuales.',
    description: 'Ofrecemos soluciones integrales para salvaguardar sus intereses en contratos y resolver disputas civiles con el mayor rigor legal.',
    bullets: [
      'Asesoría, redacción y revisión de contratos civiles de alta complejidad (promesas de compraventa, permutas, garantías).',
      'Representación en litigios por incumplimiento contractual, responsabilidad civil contractual y extracontractual.',
      'Procesos de restitución de inmuebles, pertenencias y defensa de la posesión.'
    ]
  },
  {
    id: 2,
    title: 'Derecho de Familia',
    icon: Users,
    short: 'Planificación patrimonial familiar y procesos de divorcio.',
    description: 'Acompañamos a su familia en momentos de transición y estructuración, protegiendo su bienestar emocional y patrimonio de manera ética.',
    bullets: [
      'Planificación patrimonial familiar (capitulaciones matrimoniales y maritales).',
      'Procesos de divorcio, cesación de efectos civiles, liquidación de sociedad conyugal o patrimonial de hecho.',
      'Constitución y cancelación de patrimonio de familia inembargable y afectación a vivienda familiar.'
    ]
  },
  {
    id: 3,
    title: 'Sucesiones & Liquidación Patrimonial',
    icon: FolderLock,
    short: 'Planificación sucesoral y trámites de herencias.',
    description: 'Evite conflictos futuros y asegure la transmisión ordenada de sus bienes mediante un blindaje legal y tributario de primer nivel.',
    bullets: [
      'Planificación sucesoral estratégica (redacción de testamentos, blindaje de bienes).',
      'Trámite y liquidación de sucesiones de mutuo acuerdo ante notaría o por vía judicial (procesos contenciosos).',
      'Partición de herencias y saneamiento de bienes herenciales.'
    ]
  },
  {
    id: 4,
    title: 'Derecho Administrativo & Relaciones con el Estado',
    icon: Building2,
    short: 'Representación ante el Estado y defensa frente a sanciones.',
    description: 'Defendemos sus derechos e inversiones frente a las decisiones, sanciones y exigencias de las entidades públicas.',
    bullets: [
      'Representación en procesos de responsabilidad del Estado, reparación directa y acciones de nulidad y restablecimiento del derecho.',
      'Defensa jurídica frente a pliegos de cargos, sanciones administrativas, multas y requerimientos de entes de control y vigilancia.',
      'Interposición de recursos, reclamaciones y agotamiento de la vía gubernativa ante entidades públicas.'
    ]
  },
  {
    id: 5,
    title: 'Derecho Urbanístico & Gestión Inmobiliaria',
    icon: MapPin,
    short: 'Estudio de títulos y licencias de construcción.',
    description: 'Garantice que cada transacción inmobiliaria y proyecto de construcción sea 100% viable, seguro y libre de riesgos.',
    bullets: [
      'Estudios de títulos inmobiliarios detallados para compra y venta segura de bienes raíces.',
      'Asesoría legal en proyectos de construcción, viabilidad de suelos, licencias de urbanismo y edificación.'
    ]
  },
  {
    id: 6,
    title: 'Derecho de la Seguridad Social y Pensiones',
    icon: FileText,
    short: 'Reclamación de pensiones y corrección de historia laboral.',
    description: 'Luchamos por su futuro pensional, garantizando que reciba la mesada y los derechos de ley correspondientes.',
    bullets: [
      'Estudio, cálculo legal y reclamación de pensión de vejez, invalidez y sobrevivientes ante fondos públicos (Colpensiones) y privados.',
      'Trámites de reliquidación pensional, corrección de historias laborales y demandas ordinarias laborales.',
      'Defensa e impugnación de dictámenes de pérdida de capacidad laboral.'
    ]
  },
  {
    id: 7,
    title: 'Gestión & Administración de Activos e Inmuebles',
    icon: TrendingUp,
    short: 'Control operativo, recaudo y filtro jurídico de inquilinos.',
    description: 'Administración sofisticada de sus propiedades de renta o inversión para garantizar su valorización y flujo constante.',
    bullets: [
      'Control operativo: Custodia, mantenimiento preventivo y valorización estratégica de propiedades.',
      'Gestión de recaudo: Control estricto de cánones de arrendamiento, cuotas de administración y obligaciones fiscales.',
      'Filtro jurídico: Selección rigurosa de arrendatarios mediante estudios de riesgo, solvencia y elaboración de contratos blindados con pólizas.'
    ]
  }
];

const TESTIMONIALS = [
  {
    name: 'Carlos Humberto Restrepo',
    role: 'Propietario de Portafolio Inmobiliario',
    content: 'La gestión de activos de Alianza Justa ha sido excepcional. Filtraron inquilinos con pólizas de seguridad y se encargan del recaudo mensual con puntualidad absoluta. Mi patrimonio está en las mejores manos.',
    rating: 5,
    service: 'Administración de Activos'
  },
  {
    name: 'Diana Patricia Gómez',
    role: 'Cliente de Sucesiones',
    content: 'En un momento tan difícil como la pérdida de mi padre, la firma resolvió toda la sucesión de mutuo acuerdo en tiempo récord. El trato humano, ético y la transparencia en cada costo fue impecable.',
    rating: 5,
    service: 'Sucesiones & Saneamiento'
  },
  {
    name: 'Felipe Andrés Castro',
    role: 'Empresario Sector Constructor',
    content: 'El estudio de títulos y la viabilidad del suelo para nuestro proyecto de vivienda multifamiliar se hicieron de forma ágil y minuciosa. Su conocimiento en Derecho Urbanístico nos evitó multas costosas.',
    rating: 5,
    service: 'Derecho Urbanístico'
  },
  {
    name: 'Martha Cecilia Salazar',
    role: 'Beneficiaria de Pensión',
    content: 'Después de años de negativas de mi fondo de pensiones, Alianza Justa logró la reliquidación pensional de mi esposo fallecido. Su defensa legal y el cálculo actuarial fueron perfectos.',
    rating: 5,
    service: 'Seguridad Social & Pensiones'
  }
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceId: '1',
    message: '',
    callbackTime: 'Mañana (8:00 AM - 12:00 PM)'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.phone || !formData.message) {
      alert('Por favor complete los campos obligatorios: Nombre, Celular y Mensaje.');
      return;
    }

    const selectedServiceObj = SERVICES.find(s => s.id === Number(formData.serviceId)) || SERVICES[0];

    // Create the message formatted beautifully for WhatsApp
    const whatsappMessage = `*NUEVA CONSULTA - ALIANZA JUSTA JURÍDICA & PATRIMONIAL*
----------------------------------------
⚖️ *Información del Cliente:*
• *Nombre:* ${formData.name}
• *Celular:* ${formData.phone}
• *Correo:* ${formData.email || 'No proporcionado'}
• *Horario de contacto preferido:* ${formData.callbackTime}

💼 *Servicio Solicitado:*
• ${selectedServiceObj.title}

📝 *Detalles del Caso / Consulta:*
"${formData.message}"
----------------------------------------
_Mensaje enviado automáticamente desde la Landing Page Oficial._`;

    // Encode message for URL
    const encodedText = encodeURIComponent(whatsappMessage);
    
    // Legal Chief's WhatsApp number (as requested: 3054658480, formatted with Colombian country code +57)
    const whatsappUrl = `https://wa.me/573054658480?text=${encodedText}`;

    // Update state to show beautiful confirmation modal
    setFormSubmitted(true);

    // Open WhatsApp in a new window/tab after a brief delay so the user sees the confirmation
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 1500);
  };

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-gold-500 selection:text-slate-950 font-sans">
      
      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-navy-950/90 backdrop-blur-md border-b border-gold-900/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Brand Name */}
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => scrollToSection('inicio')}>
              <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-navy-950 to-slate-950 border border-gold-500/30 rounded-lg shadow-md group-hover:border-gold-400 transition-all">
                <LogoReal className="w-10 h-10" variant="icon" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold uppercase tracking-wider text-gold-400 font-serif leading-tight group-hover:text-gold-300 transition-colors">ALIANZA JUSTA</span>
                <span className="text-[10px] text-slate-400 font-sans tracking-wide leading-none uppercase">Jurídica & Patrimonial</span>
              </div>
            </div>

            {/* Desktop Nav Items */}
            <nav className="hidden md:flex space-x-8 text-sm font-medium">
              {['INICIO', 'NOSOTROS', 'MISION', 'VISION', 'CONTACTO'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-slate-300 hover:text-gold-400 transition-colors duration-200 tracking-wider relative group py-2"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            {/* Desktop Call To Action Button */}
            <div className="hidden md:block">
              <button
                onClick={() => scrollToSection('contacto')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-slate-950 font-semibold rounded shadow-md hover:shadow-gold-500/20 transform hover:-translate-y-0.5 transition-all text-xs tracking-wider uppercase"
              >
                <Calendar className="w-4 h-4" />
                <span>Agende su Cita</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-slate-400 hover:text-gold-400 hover:bg-navy-900 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-navy-950 border-b border-gold-900/30"
            >
              <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col items-stretch text-center">
                {['INICIO', 'NOSOTROS', 'MISION', 'VISION', 'CONTACTO'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block px-3 py-3 rounded-md text-base font-medium text-slate-300 hover:text-gold-400 hover:bg-navy-900 transition-all"
                  >
                    {item}
                  </button>
                ))}
                <div className="pt-4 px-3">
                  <button
                    onClick={() => scrollToSection('contacto')}
                    className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 font-bold rounded shadow-md tracking-wider uppercase text-sm"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Agende su Cita</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section id="inicio" className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-navy-950 via-slate-900 to-navy-950">
        {/* Background Decorative Overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay">
          <Image
            src={heroLawFirm}
            alt="Firma Jurídica Alianza Justa"
            fill
            priority
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-gold-950/10 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text Context */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-900/30 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-widest uppercase"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Excelencia & Respaldo Legal</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight text-white leading-tight"
              >
                FIRMA - ALIANZA JUSTA <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-500">
                  Jurídica & Patrimonial
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl text-gold-200/90 font-medium italic max-w-2xl mx-auto lg:mx-0"
              >
                &ldquo;Protegemos tu futuro con experiencia legal comprobada.&rdquo;
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Más que asesoría legal, ofrecemos respaldo, confianza y soluciones efectivas para la administración de propiedades y la atención de sus asuntos jurídicos de alta complejidad.
              </motion.p>

              {/* Hero Call to Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
              >
                <button
                  onClick={() => scrollToSection('contacto')}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-slate-950 font-bold rounded shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25 transition-all text-sm uppercase tracking-wider flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4.5 h-4.5" />
                  <span>Agendar Consulta</span>
                </button>
                <button
                  onClick={() => scrollToSection('servicios')}
                  className="w-full sm:w-auto px-8 py-4 bg-transparent border border-slate-700 hover:border-gold-500 text-slate-300 hover:text-gold-400 font-semibold rounded transition-all text-sm uppercase tracking-wider flex items-center justify-center space-x-2"
                >
                  <span>Ver Portafolio</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Quick Hero Floating Features Panel */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 to-navy-500/10 blur-3xl rounded-full" />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative bg-gradient-to-br from-navy-950 to-slate-950 border border-gold-900/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6"
              >
                <div className="flex flex-col items-center border-b border-gold-900/20 pb-5 text-center">
                  <LogoReal className="w-full max-w-[280px] h-auto mb-2 drop-shadow-lg animate-float" variant="full" />
                </div>

                <div className="space-y-4">
                  {[
                    'Especialistas en Blindaje de Patrimonio',
                    'Administración Confiable de Propiedades',
                    'Asistencia Legal Personalizada & Ética',
                    'Tratamiento de Litigios de Alta Complejidad'
                  ].map((feat, index) => (
                    <div key={index} className="flex items-start space-x-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <div className="bg-navy-900/50 border border-gold-900/20 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-gold-400" />
                      <span className="text-xs text-slate-300">Horario Hábil: Lun - Vie 8AM-5PM</span>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* NOSOTROS / CORPORATE PROFILE SECTION */}
      <section id="nosotros" className="py-24 bg-navy-950 border-t border-gold-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-gold-500 uppercase tracking-widest">Nuestra Firma</h2>
            <p className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Sólida Trayectoria en Defensa Jurídica & Gestión de Activos
            </p>
            <div className="w-16 h-1 bg-gold-500 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-900/60 border border-slate-800 hover:border-gold-500/30 p-8 rounded-xl transition-all hover:bg-slate-900/90 shadow-lg flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-12 w-12 bg-gold-950/40 rounded-lg flex items-center justify-center border border-gold-500/30 text-gold-400">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white">Defensa Rigurosa</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Ofrecemos representación rigurosa y altamente cualificada en litigios civiles, administrativos y reclamaciones de la seguridad social. Nos caracterizamos por estudiar cada expediente de manera individual y detallada.
                </p>
              </div>
              <span className="text-gold-500 font-semibold text-xs tracking-wider uppercase mt-6 inline-flex items-center space-x-1 cursor-pointer hover:text-gold-400" onClick={() => scrollToSection('servicios')}>
                <span>Conocer áreas</span> <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 hover:border-gold-500/30 p-8 rounded-xl transition-all hover:bg-slate-900/90 shadow-lg flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-12 w-12 bg-gold-950/40 rounded-lg flex items-center justify-center border border-gold-500/30 text-gold-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white">Gestión Patrimonial</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  La administración de sus propiedades merece un enfoque legal de alto nivel. Realizamos un exhaustivo filtro legal de candidatos, recaudo blindado de cánones y control operativo integral para asegurar su tranquilidad.
                </p>
              </div>
              <span className="text-gold-500 font-semibold text-xs tracking-wider uppercase mt-6 inline-flex items-center space-x-1 cursor-pointer hover:text-gold-400" onClick={() => scrollToSection('servicios')}>
                <span>Ver servicios inmobiliarios</span> <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 hover:border-gold-500/30 p-8 rounded-xl transition-all hover:bg-slate-900/90 shadow-lg flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-12 w-12 bg-gold-950/40 rounded-lg flex items-center justify-center border border-gold-500/30 text-gold-400">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-white">Blindaje Sucesoral</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Protegemos sus activos a largo plazo mediante planificación familiar, capitulaciones y fideicomisos estratégicos. Garantizamos que el esfuerzo de su vida trascienda a las siguientes generaciones sin trabas legales.
                </p>
              </div>
              <span className="text-gold-500 font-semibold text-xs tracking-wider uppercase mt-6 inline-flex items-center space-x-1 cursor-pointer hover:text-gold-400" onClick={() => scrollToSection('contacto')}>
                <span>Solicitar estudio</span> <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-r from-navy-900 to-slate-950 border border-gold-900/20 rounded-2xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl text-center md:text-left">
              <h3 className="text-2xl font-serif text-white font-semibold">¿Necesita asistencia jurídica inmediata?</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Nuestros asesores se encuentran disponibles para evaluar los detalles de su caso. Agende una videollamada o cita presencial de manera rápida y segura por WhatsApp.
              </p>
            </div>
            <button
              onClick={() => scrollToSection('contacto')}
              className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 font-bold uppercase text-xs tracking-wider rounded shadow hover:from-gold-500 hover:to-gold-400 transform hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Contactar Especialista</span>
            </button>
          </div>
        </div>
      </section>

      {/* MISSION & VISION SECTION */}
      <section id="mision" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            
            {/* MISIÓN CARD */}
            <motion.div
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-gradient-to-br from-navy-950 to-slate-950 border border-gold-900/30 p-8 sm:p-12 rounded-2xl flex flex-col justify-between shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 blur-3xl pointer-events-none rounded-full" />
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-950 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-widest uppercase">
                  <span>Misión de Alianza Justa</span>
                </div>
                <h3 className="text-3xl font-serif text-white font-bold tracking-tight">Nuestra Misión</h3>
                <p className="text-slate-300 text-base leading-relaxed font-sans">
                  &ldquo;En Alianza Justa Jurídica & Patrimonial, brindamos soluciones legales integrales y de alta consultoría en la gestión de activos, orientados a salvaguardar, optimizar y defender el patrimonio de nuestros clientes. A través de un ejercicio ético, riguroso y personalizado, en Derecho Civil, Familia, Sucesiones, Urbanístico, Seguridad Social y Administrativo. Construimos alianzas de confianza a largo plazo, garantizando seguridad jurídica y tranquilidad en cada una de sus decisiones e inversiones..&rdquo;
                </p>
              </div>

              <div className="flex items-center space-x-4 border-t border-gold-900/20 pt-8 mt-8">
                <div className="h-10 w-10 bg-gold-950 rounded-full flex items-center justify-center text-gold-400 font-serif font-bold border border-gold-500/30 text-sm">
                  M
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-serif">Compromiso Inquebrantable</h4>
                  <p className="text-xs text-slate-400">Garantía de ética y rigurosidad legal</p>
                </div>
              </div>
            </motion.div>

            {/* VISION CARD */}
            <motion.div
              id="vision"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative bg-gradient-to-br from-navy-950 to-slate-950 border border-gold-900/30 p-8 sm:p-12 rounded-2xl flex flex-col justify-between shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 blur-3xl pointer-events-none rounded-full" />
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-950 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-widest uppercase">
                  <span>Visión 2030</span>
                </div>
                <h3 className="text-3xl font-serif text-white font-bold tracking-tight">Nuestra Visión</h3>
                <p className="text-slate-300 text-base leading-relaxed font-sans">
                  &ldquo;Para el año 2030, consolidarnos como la firma líder el referente estratégico en servicios jurídicos y especializados y, administración de propiedades en la región, siendo reconocidos por nuestra excelencia corporativa, la sofisticación en la resolución de conflictos legales y la efectividad en la protección integral del patrimonio de personas, familias y empresas.&rdquo;
                </p>
              </div>

              <div className="flex items-center space-x-4 border-t border-gold-900/20 pt-8 mt-8">
                <div className="h-10 w-10 bg-gold-950 rounded-full flex items-center justify-center text-gold-400 font-serif font-bold border border-gold-500/30 text-sm">
                  V
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white font-serif">Proyección de Liderazgo</h4>
                  <p className="text-xs text-slate-400">Consolidación estratégica y excelencia integral</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* PORTFOLIO OF SERVICES SECTION */}
      <section id="servicios" className="py-24 bg-gradient-to-b from-slate-900 via-navy-950 to-slate-900 border-t border-gold-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-gold-500 uppercase tracking-widest">Áreas de Práctica</h2>
            <p className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Nuestro Portafolio de Servicios de Alta Consultoría
            </p>
            <p className="text-slate-400 text-sm">
              Seleccione una categoría para explorar la profundidad de nuestra oferta legal y de administración.
            </p>
            <div className="w-16 h-1 bg-gold-500 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left side: Navigation Items */}
            <div className="lg:col-span-5 space-y-3">
              {SERVICES.map((service) => {
                const IconComponent = service.icon;
                const isSelected = selectedService.id === service.id;
                return (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all flex items-center space-x-4 group ${
                      isSelected
                        ? 'bg-gradient-to-r from-gold-950/40 to-navy-950/60 border-gold-500/60 shadow-md'
                        : 'bg-navy-950/40 border-slate-800 hover:border-gold-500/20 hover:bg-navy-950/80'
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-gold-500 text-slate-950 border-gold-400'
                        : 'bg-navy-900 text-gold-400 border-gold-900/20 group-hover:bg-gold-950'
                    }`}>
                      <IconComponent className="w-5 h-5 shrink-0" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-sm font-bold tracking-tight font-serif truncate transition-colors ${
                        isSelected ? 'text-gold-400' : 'text-slate-200 group-hover:text-gold-400'
                      }`}>
                        {service.title}
                      </h4>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{service.short}</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${
                      isSelected ? 'text-gold-400 translate-x-1' : 'text-slate-600 group-hover:text-gold-500'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Right side: Detailed View */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedService.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-br from-navy-950 to-slate-950 border border-gold-900/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 blur-3xl pointer-events-none rounded-full" />
                  
                  {/* Service Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gold-900/20 pb-6 mb-6 gap-4">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-gold-950/50 border border-gold-500/40 rounded-xl text-gold-400">
                        {React.createElement(selectedService.icon, { className: 'w-7 h-7' })}
                      </div>
                      <div>
                        <span className="text-[10px] tracking-widest font-semibold uppercase text-gold-400">Área de Especialidad</span>
                        <h3 className="text-2xl font-serif font-bold text-white mt-0.5">{selectedService.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {selectedService.description}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400">Especificaciones del Servicio</h4>
                    <div className="grid grid-cols-1 gap-3.5">
                      {selectedService.bullets.map((bullet, idx) => (
                        <div key={idx} className="flex items-start space-x-3.5 bg-navy-900/30 border border-gold-900/10 p-3.5 rounded-lg hover:bg-navy-900/50 transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-300 leading-relaxed">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Custom Consult CTA inside card */}
                  <div className="pt-8 border-t border-gold-900/20 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <p className="text-xs text-slate-400">¿Desea consultar sobre este servicio en particular?</p>
                      <p className="text-sm text-white font-medium">Asesoría directa y confidencial</p>
                    </div>
                    <button
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, serviceId: String(selectedService.id) }));
                        scrollToSection('contacto');
                      }}
                      className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-slate-950 font-bold text-xs uppercase tracking-wider rounded shadow hover:from-gold-500 hover:to-gold-400 transition-all flex items-center justify-center space-x-1"
                    >
                      <span>Preguntar sobre {selectedService.title.split(' ')[0]}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-24 bg-navy-950 border-t border-gold-900/10 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold-950/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-gold-500 uppercase tracking-widest">Testimonios Reales</h2>
            <p className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Opiniones de Quienes Confían en Nosotros
            </p>
            <div className="w-16 h-1 bg-gold-500 mx-auto mt-2" />
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="relative overflow-hidden min-h-[300px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="w-full bg-gradient-to-br from-slate-900 to-navy-900/80 border border-gold-900/20 rounded-2xl p-8 sm:p-12 shadow-2xl text-center space-y-6"
                >
                  {/* Rating Stars */}
                  <div className="flex justify-center space-x-1 text-gold-400">
                    {Array.from({ length: TESTIMONIALS[testimonialIndex].rating }).map((_, idx) => (
                      <span key={idx} className="text-xl">★</span>
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-slate-200 text-base sm:text-xl font-serif italic leading-relaxed max-w-2xl mx-auto">
                    &ldquo;{TESTIMONIALS[testimonialIndex].content}&rdquo;
                  </p>

                  {/* Profile Metadata */}
                  <div className="space-y-1">
                    <h4 className="text-white font-bold font-serif text-sm sm:text-base">
                      {TESTIMONIALS[testimonialIndex].name}
                    </h4>
                    <p className="text-xs text-gold-500 tracking-wide uppercase font-sans">
                      {TESTIMONIALS[testimonialIndex].role}
                    </p>
                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-gold-950/60 border border-gold-900/30 text-[10px] text-gold-400 mt-2">
                      Servicio: {TESTIMONIALS[testimonialIndex].service}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Testimonials Controls */}
            <div className="flex justify-center items-center space-x-6 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full bg-navy-900 border border-gold-900/20 hover:border-gold-500 hover:bg-gold-950/20 text-gold-400 transition-all focus:outline-none"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex space-x-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTestimonialIndex(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === testimonialIndex ? 'w-8 bg-gold-500' : 'w-2.5 bg-slate-700'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full bg-navy-900 border border-gold-900/20 hover:border-gold-500 hover:bg-gold-950/20 text-gold-400 transition-all focus:outline-none"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM & WHATSAPP REDIRECTION */}
      <section id="contacto" className="py-24 bg-slate-900 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-transparent to-navy-950 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-gold-500 uppercase tracking-widest">Agende con Nosotros</h2>
            <p className="text-3xl sm:text-4xl font-serif font-semibold text-white">
              Formulario de Agendamiento de Consultas
            </p>
            <p className="text-slate-400 text-sm">
              Complete la información de su caso para enviarlo de inmediato a la Directora Jurídica por WhatsApp y agendar una cita prioritaria.
            </p>
            <div className="w-16 h-1 bg-gold-500 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Direct Contact Info Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-gradient-to-br from-navy-950 to-slate-950 border border-gold-900/30 rounded-2xl p-8 shadow-2xl space-y-8">
                
                <div className="space-y-4">
                  <h3 className="text-xl font-serif font-bold text-white tracking-tight">Atención Directa</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Al diligenciar el formulario, nuestro sistema recopilará sus datos de manera confidencial y estructurará el mensaje para agendar directamente por WhatsApp.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* WhatsApp */}
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-400 shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">WhatsApp Oficial</h4>
                      <p className="text-sm font-semibold text-white mt-1">+57 305 465 8480</p>
                      <span className="text-[10px] text-emerald-400 font-medium">Respuesta prioritaria en línea</span>
                    </div>
                  </div>

                  {/* Correo Electrónico */}
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gold-950/60 border border-gold-500/40 rounded-xl text-gold-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Correo Corporativo</h4>
                      <p className="text-sm font-semibold text-white mt-1">clientesajp3@gmail.com</p>
                      <span className="text-[10px] text-slate-400">Consultas, convenios y PQRs</span>
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-indigo-950/60 border border-indigo-500/40 rounded-xl text-indigo-400 shrink-0">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Instagram Profesional</h4>
                      <a
                        href="https://www.instagram.com/martavargas.abogada/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-white hover:text-gold-400 transition-colors mt-1 block"
                      >
                        @martavargas.abogada
                      </a>
                      <span className="text-[10px] text-slate-400">Consejos legales y actualidad</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gold-900/20 text-center">
                  <span className="text-xs italic text-gold-300">
                    &ldquo;Protegemos tu futuro con experiencia legal comprobada.&rdquo;
                  </span>
                </div>

              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-8">
              <div className="bg-gradient-to-br from-navy-950 to-slate-950 border border-gold-900/30 rounded-2xl p-6 sm:p-10 shadow-2xl relative">
                
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  {/* Name and Email in grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Nombre Completo <span className="text-gold-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ej. Juan Pérez Celis"
                        className="w-full bg-slate-900/80 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Correo Electrónico (Opcional)
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Ej. juan.perez@correo.com"
                        className="w-full bg-slate-900/80 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone and Service Interested */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Número de Celular / WhatsApp <span className="text-gold-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Ej. 3054658480"
                        className="w-full bg-slate-900/80 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="serviceId" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        Servicio Legal o de Administración <span className="text-gold-500">*</span>
                      </label>
                      <select
                        id="serviceId"
                        name="serviceId"
                        value={formData.serviceId}
                        onChange={handleInputChange}
                        className="w-full bg-slate-900/80 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-gold-500 transition-colors"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Callback Preferred Time */}
                  <div className="space-y-2">
                    <label htmlFor="callbackTime" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Horario de Contacto de su Preferencia
                    </label>
                    <select
                      id="callbackTime"
                      name="callbackTime"
                      value={formData.callbackTime}
                      onChange={handleInputChange}
                      className="w-full bg-slate-900/80 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-gold-500 transition-colors"
                    >
                      <option value="Mañana (8:00 AM - 12:00 PM)">Mañana (8:00 AM - 12:00 PM)</option>
                      <option value="Tarde (2:00 PM - 5:00 PM)">Tarde (2:00 PM - 5:00 PM)</option>
                      <option value="Cualquier momento hábil">Cualquier momento hábil (Prioritario)</option>
                    </select>
                  </div>

                  {/* Message Detail */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Detalle de su Consulta / Asunto Jurídico <span className="text-gold-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Describa brevemente su situación o los requerimientos de su inmueble..."
                      className="w-full bg-slate-900/80 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-4.5 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 hover:from-emerald-400 hover:via-green-400 hover:to-emerald-500 text-slate-950 font-black uppercase text-base tracking-widest rounded-xl shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transform hover:-translate-y-1 transition-all flex items-center justify-center space-x-3 cursor-pointer border-2 border-emerald-300/40 relative overflow-hidden group animate-pulse-glow"
                    >
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 1.967 14.063.94 11.445.941c-5.436 0-9.86 4.37-9.864 9.8 0 1.693.454 3.344 1.313 4.79l-.95 3.473 3.567-.936zM17.41 14.86c-.314-.157-1.854-.913-2.135-1.015-.282-.102-.487-.153-.69.153-.204.307-.79.1-.968.1-.178-.1-.356-.153-.67-.31-1.32-.527-2.354-1.516-2.922-2.498-.153-.263-.016-.405.116-.536.12-.12.262-.307.394-.46.13-.153.176-.256.263-.427.087-.17.043-.324-.022-.452-.064-.13-.565-1.375-.774-1.875-.203-.496-.41-.427-.564-.435-.145-.008-.31-.008-.475-.008-.166 0-.436.06-.664.307-.228.248-.87.85-.87 2.07 0 1.22.885 2.403.985 2.541.1.137 1.74 2.642 4.215 3.702.589.252 1.05.402 1.41.516.593.189 1.134.162 1.56.098.475-.072 1.453-.593 1.658-1.166.205-.572.205-1.063.143-1.166-.062-.102-.228-.153-.542-.31z" />
                      </svg>
                      <span>ENVIAR</span>
                    </button>
                    <p className="text-[11px] text-slate-400 text-center mt-3.5 leading-relaxed">
                      Al presionar el botón, se estructurará automáticamente su mensaje y se le redirigirá de manera segura a la cuenta oficial de WhatsApp (3054658480).
                    </p>
                  </div>

                </form>

                {/* Submitting/Submitted State Overlay Modal */}
                <AnimatePresence>
                  {formSubmitted && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-navy-950/95 rounded-2xl flex flex-col items-center justify-center text-center p-6 sm:p-10 z-10 space-y-4"
                    >
                      <div className="h-16 w-16 bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 rounded-full flex items-center justify-center animate-bounce">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-serif text-white font-bold">¡Solicitud Procesada Exitosamente!</h3>
                      <p className="text-slate-300 text-sm max-w-md">
                        Estamos abriendo una nueva ventana de WhatsApp segura para conectar directamente con la Directora Jurídica Marta Vargas.
                      </p>
                      <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                        <button
                          onClick={() => {
                            const selectedServiceObj = SERVICES.find(s => s.id === Number(formData.serviceId)) || SERVICES[0];
                            const whatsappMessage = `*NUEVA CONSULTA - ALIANZA JUSTA JURÍDICA & PATRIMONIAL*\n----------------------------------------\n⚖️ *Información del Cliente:*\n• *Nombre:* ${formData.name}\n• *Celular:* ${formData.phone}\n• *Correo:* ${formData.email || 'No proporcionado'}\n• *Horario de contacto preferido:* ${formData.callbackTime}\n\n💼 *Servicio Solicitado:*\n• ${selectedServiceObj.title}\n\n📝 *Detalles del Caso / Consulta:*\n"${formData.message}"\n----------------------------------------\n_Mensaje enviado automáticamente desde la Landing Page Oficial._`;
                            window.open(`https://wa.me/573054658480?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
                          }}
                          className="px-6 py-2.5 bg-emerald-500 text-slate-950 font-bold text-xs rounded uppercase tracking-wider hover:bg-emerald-400 transition-colors"
                        >
                          Reintentar WhatsApp
                        </button>
                        <button
                          onClick={() => setFormSubmitted(false)}
                          className="px-6 py-2.5 bg-slate-800 text-slate-300 font-bold text-xs rounded uppercase tracking-wider hover:bg-slate-700 transition-colors"
                        >
                          Volver a Editar
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-navy-950 border-t border-gold-900/30 text-slate-400 pt-16 pb-12 relative overflow-hidden">
        
        {/* Background Subtle Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-700 via-gold-500 to-gold-700" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-gold-900/10">
            
            {/* Logo/Brand column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-navy-950 border border-gold-500/30 rounded-lg p-0.5">
                  <LogoReal className="w-full h-full" variant="icon" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-400 font-serif leading-tight">ALIANZA JUSTA</span>
                  <span className="text-[10px] text-slate-500 font-sans tracking-wide leading-none uppercase">Jurídica & Patrimonial</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Más que asesoría legal, ofrecemos respaldo, confianza y soluciones efectivas para la administración de propiedades y la atención de sus asuntos jurídicos.
              </p>
              <div className="pt-2">
                <p className="text-[11px] text-slate-500 italic">
                  &ldquo;Protegemos tu futuro con experiencia legal comprobada.&rdquo;
                </p>
              </div>
            </div>

            {/* Quick Navigation column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 font-serif">Navegación</h4>
              <ul className="space-y-2 text-xs">
                {['INICIO', 'NOSOTROS', 'MISION', 'VISION', 'CONTACTO'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="hover:text-gold-400 transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct contact column */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 font-serif">Contacto Directo</h4>
              <ul className="space-y-3 text-xs">
                <li className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                  <a href="mailto:clientesajp3@gmail.com" className="hover:text-gold-400 transition-colors">
                    clientesajp3@gmail.com
                  </a>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                  <span>+57 305 465 8480</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Instagram className="w-4 h-4 text-gold-500 shrink-0" />
                  <a
                    href="https://www.instagram.com/martavargas.abogada/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-400 transition-colors"
                  >
                    @martavargas.abogada
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Legal Disclaimer & Intellectual properties */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] text-slate-500 gap-4">
            <p>
              &copy; {new Date().getFullYear()} Alianza Justa Jurídica & Patrimonial. Todos los derechos reservados.
            </p>
            <p>
              Diseñado con rigurosidad ética y protección legal.
            </p>
          </div>
        </div>

      </footer>

    </div>
  );
}
