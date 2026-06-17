/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  Briefcase, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  PhoneCall, 
  MapPin, 
  Layers, 
  Scale, 
  ChevronRight,
  Info,
  Calendar,
  Sparkles,
  Zap,
  X,
  Menu,
  Award,
  BookOpen,
  DollarSign,
  Fingerprint
} from 'lucide-react';

export default function App() {
  // Navigation tabs / active view manager
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState<boolean>(false);
  
  // Quick Calculator State for lead engagement in the "Soluciones" page
  const [annualRevenueRange, setAnnualRevenueRange] = useState<string>('mid');
  const [hasSaldosAFavor, setHasSaldosAFavor] = useState<boolean>(true);

  // Phone number for WhatsApp conversion
  const corporateWhatsApp = "5491132145678"; 

  const getWhatsAppLink = (messageText: string) => {
    return `https://wa.me/${corporateWhatsApp}?text=${encodeURIComponent(messageText)}`;
  };

  // Predefined conversions messages requested by the user
  const cta_1_Msg = "Hola Estudio CLF, vi su web y necesito realizar una consulta general sobre sus servicios contables.";
  const cta_2_Msg = "Hola Estudio CLF, quiero consultar por asesoramiento impositivo y balances para una empresa S.R.L. / S.A.";
  const cta_3_Msg = "Hola Estudio CLF, soy Responsable Inscripto y me interesa coordinar una asesoría para optimizar mis liquidaciones mensuales.";
  const cta_4_Msg = "Hola, necesito asistencia urgente de un contador debido a una notificación, intimación o inconveniente con ARCA/Ingresos Brutos.";

  // Navigation controller helper
  const navigateTo = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrivacyModalToggle = () => {
    setIsPrivacyModalOpen(!isPrivacyModalOpen);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative select-none selection:bg-amber-500/20 selection:text-amber-300">
      
      {/* Exquisite Top Golden Status Thread */}
      <div className="h-[3px] bg-gradient-to-r from-blue-900 via-amber-500 to-slate-900 w-full z-50"></div>
      
      {/* Decorative ambient elements simulating a premium digital boutique security bunker */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-950/15 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-[400px] left-0 w-[450px] h-[450px] bg-amber-950/5 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-[200px] right-10 w-[600px] h-[600px] bg-sky-950/10 rounded-full blur-[160px] pointer-events-none -z-10"></div>

      {/* HEADER & NAVEGACIÓN */}
      <header className="sticky top-0 bg-slate-950/90 backdrop-blur-md border-b border-slate-900/80 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between">
          
          {/* Corporate Brand Identity */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30 w-12 h-12 flex items-center justify-center rounded-sm shadow-lg shadow-amber-500/5">
              <span className="serif-font text-amber-500 font-bold text-2xl tracking-widest">CLF</span>
            </div>
            <div>
              <div className="serif-font font-bold tracking-[0.18em] text-white text-lg sm:text-xl">
                ESTUDIO CONTABLE CLF
              </div>
              <div className="text-[9px] tracking-[0.22em] text-amber-500 font-semibold uppercase">
                Ingeniería Fiscal & Corporativa • Premium
              </div>
            </div>
          </div>

          {/* Desktop Navigation Menú Clean */}
          <nav className="hidden lg:flex items-center space-x-8">
            {[
              { id: 'home', label: 'Inicio' },
              { id: 'soluciones', label: 'Soluciones' },
              { id: 'empresas', label: 'Empresas (SRL/SA)' },
              { id: 'autonomos', label: 'Autónomos' },
              { id: 'nosotras', label: 'Nosotras' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`text-xs font-semibold tracking-widest uppercase transition-all duration-300 relative py-2 cursor-pointer ${
                  activeTab === item.id 
                    ? 'text-amber-500 font-bold' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-amber-500 rounded-full"></span>
                )}
              </button>
            ))}
          </nav>

          {/* Right Header Action */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href={getWhatsAppLink(cta_1_Msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2.5 border border-amber-500/30 text-[10px] font-bold uppercase tracking-wider text-amber-500 hover:text-slate-950 hover:bg-amber-500 transition-all duration-300 rounded-sm bg-amber-500/5 cursor-pointer"
            >
              <PhoneCall className="mr-2 h-3.5 w-3.5" />
              Línea Directa
            </a>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-950 border-b border-slate-900 px-4 py-6 space-y-4 animate-fadeIn">
            <div className="flex flex-col space-y-3">
              {[
                { id: 'home', label: 'Inicio' },
                { id: 'soluciones', label: 'Soluciones Estratégicas' },
                { id: 'empresas', label: 'Empresas (SRL / SA)' },
                { id: 'autonomos', label: 'Autónomos (Inscriptos)' },
                { id: 'nosotras', label: 'Nosotras (El Estudio)' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`text-left text-sm font-semibold tracking-wider uppercase py-2.5 border-b border-slate-900/50 ${
                    activeTab === item.id ? 'text-amber-500 font-bold' : 'text-slate-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <a 
                href={getWhatsAppLink(cta_1_Msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 border border-amber-500/30 text-xs font-bold uppercase tracking-wider text-amber-500 bg-amber-500/5 rounded-sm block"
              >
                Línea Directa Corporativa
              </a>
            </div>
          </div>
        )}
      </header>

      {/* MAIN VIEWS CONTROLLER */}
      <main className="flex-grow">
        
        {/* VIEW 1: HOME (INICIO) */}
        {activeTab === 'home' && (
          <div>
            {/* HERO SECTION DE ALTO IMPACTO */}
            <section className="relative py-20 sm:py-28 md:py-36 border-b border-slate-900">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
                
                {/* Elite Distinction Tag */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-sm text-[10px] font-bold tracking-[0.25em] uppercase bg-slate-900 border border-amber-500/20 text-amber-500 mx-auto">
                  <Fingerprint className="w-3.5 h-3.5 mr-2 text-amber-500" />
                  Asesoramiento Contable, Legal y Tributario Exclusivo
                </div>

                {/* H1 Titulazo Letal */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto">
                  Tome el control absoluto de sus <span className="text-amber-500">ganancias</span> bajo un blindaje fiscal infranqueable.
                </h1>

                {/* H2 Subtítulo Corporativo */}
                <h2 className="text-base sm:text-lg md:text-xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
                  Evite contingencias impositivas complejas y optimice de forma legal y estructurada la rentabilidad real de su patrimonio en la República Argentina. Nos especializamos con excelencia en el resguardo operacional de <strong className="text-white font-medium">S.R.L., S.A., y Responsables Inscriptos</strong>.
                </h2>

                {/* BOTÓN DE CONVERSIÓN #1 (Urgencia/General) */}
                <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
                  <a 
                    href={getWhatsAppLink(cta_1_Msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-extrabold uppercase tracking-widest text-xs transition-all duration-300 rounded-sm shadow-xl shadow-amber-500/10 cursor-pointer group"
                    id="cta-general-home"
                  >
                    Línea Directa de Asesoramiento
                    <ArrowRight className="ml-2.5 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </a>

                  {/* Operational Status indicator to inspire complete safety */}
                  <div className="flex items-center space-x-2 text-left bg-slate-900 border border-slate-800/80 px-4 py-3 rounded-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono tracking-wider">
                      Guardia Impositiva ARCA: <strong className="text-white">ON</strong>
                    </span>
                  </div>
                </div>

                {/* Client Profile logos/pills to build massive authority */}
                <div className="pt-10 border-t border-slate-900 max-w-3xl mx-auto">
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-4">
                    SOCIOS ESTRATÉGICOS DE GRANDES CONTRIBUYENTES Y DIRECTORES DE:
                  </p>
                  <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 opacity-80">
                    <span className="serif-font text-xs tracking-[0.25em] text-slate-400 border border-slate-800/60 px-3 py-1 bg-slate-900/30">SOCIEDADES ANÓNIMAS</span>
                    <span className="serif-font text-xs tracking-[0.25em] text-slate-400 border border-slate-800/60 px-3 py-1 bg-slate-900/30">EMPRESAS S.R.L.</span>
                    <span className="serif-font text-xs tracking-[0.25em] text-slate-400 border border-slate-800/60 px-3 py-1 bg-slate-900/30">RESPONSABLES INSCRIPTOS</span>
                  </div>
                </div>

              </div>
            </section>

            {/* SECCIÓN DE DOLORES (¿Por qué nos necesitan? - Home) */}
            <section className="py-20 sm:py-24 bg-slate-900/30 border-b border-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Intro dolor text Header */}
                <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
                  <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-amber-500">
                    Obstáculos Críticos
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                    ¿Qué riesgos están drenando silenciosamente la rentabilidad de su negocio hoy?
                  </h2>
                  <p className="text-slate-400 text-sm sm:text-base font-light">
                    Dirigir una organización en nuestro país exige un control absoluto. No deje que detalles impositivos o de auditoría paralicen el crecimiento de su empresa.
                  </p>
                </div>

                {/* Grid of 3 clean cards, max 2 text lines layout requested */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Tarjeta 1 */}
                  <div className="bg-slate-950/60 border border-slate-800/80 p-6 sm:p-8 rounded-sm hover:border-amber-500/20 transition-all duration-300 relative overflow-hidden group">
                    <div className="w-1.5 h-full bg-slate-800 absolute left-0 top-0 group-hover:bg-amber-500 transition-colors"></div>
                    <div className="space-y-4">
                      <div className="p-2.5 bg-slate-900 rounded-sm border border-slate-800 w-fit text-amber-500">
                        <Layers className="h-5 w-5" />
                      </div>
                      <h3 className="serif-font text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                        El Laberinto Impositivo
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm line-clamp-2">
                        Superposición de gravámenes nacionales y provinciales, Convenio Multilateral complejo y retenciones destructoras de flujo.
                      </p>
                    </div>
                  </div>

                  {/* Tarjeta 2 */}
                  <div className="bg-slate-950/60 border border-slate-800/80 p-6 sm:p-8 rounded-sm hover:border-amber-500/20 transition-all duration-300 relative overflow-hidden group">
                    <div className="w-1.5 h-full bg-slate-800 absolute left-0 top-0 group-hover:bg-red-500/80 transition-colors"></div>
                    <div className="space-y-4">
                      <div className="p-2.5 bg-slate-900 rounded-sm border border-slate-800 w-fit text-red-500">
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <h3 className="serif-font text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                        Blindaje ante ARCA
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm line-clamp-2">
                        Fiscalizaciones electrónicas preventivas de ARCA, intimaciones rápidas por domicilio fiscal y suspensión de claves impositivas.
                      </p>
                    </div>
                  </div>

                  {/* Tarjeta 3 */}
                  <div className="bg-slate-950/60 border border-slate-800/80 p-6 sm:p-8 rounded-sm hover:border-amber-500/20 transition-all duration-300 relative overflow-hidden group">
                    <div className="w-1.5 h-full bg-slate-800 absolute left-0 top-0 group-hover:bg-amber-500 transition-colors"></div>
                    <div className="space-y-4">
                      <div className="p-2.5 bg-slate-900 rounded-sm border border-slate-800 w-fit text-amber-500">
                        <Users className="h-5 w-5" />
                      </div>
                      <h3 className="serif-font text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                        Gestión de Capital Humano
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm line-clamp-2">
                        Cálculo estricto de multas de liquidación paritaria, convenios complejos, aportes patronales integrales y blindaje legal.
                      </p>
                    </div>
                  </div>

                </div>

                {/* Call to action for deep analysis */}
                <div className="mt-12 text-center">
                  <p className="text-xs text-slate-400 mb-4 font-mono">
                    ¿Desea explorar cómo operamos ante estas trabas? Revise nuestras Soluciones completas.
                  </p>
                  <button 
                    onClick={() => navigateTo('soluciones')}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-amber-400 group cursor-pointer"
                  >
                    Ver Soluciones Detalladas
                    <ChevronRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            </section>

            {/* SECCIÓN DE ALERTA DE SEGUNDO IMPACTO / ACCIÓN DE EMERGENCIA */}
            <section className="py-16 bg-slate-950 border-b border-slate-900">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-red-900/30 p-6 sm:p-10 rounded-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-900/5 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="space-y-3 text-left">
                    <span className="inline-flex items-center text-[9px] font-bold uppercase tracking-widest text-red-500 bg-red-950/40 border border-red-900/30 px-2 py-0.5 rounded-sm">
                      Módulo de Intervención Urgente
                    </span>
                    <h3 className="serif-font text-xl sm:text-2xl font-bold text-white">
                      ¿Recibió una intimación electrónica o tiene sus cuentas suspendidas?
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                      El plazo para defender sus derechos es crítico. Contamos con un equipo especialista de guardia preparado para impugnar fallos y responder inspecciones impositivas antes de que se formalice un embargo de cuentas bancarias.
                    </p>
                  </div>

                  {/* BOTÓN DE CONVERSIÓN #4 (Perfil Emergencia) */}
                  <a 
                    href={getWhatsAppLink(cta_4_Msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full md:w-auto inline-flex items-center justify-center px-6 py-4 bg-red-950/50 hover:bg-red-900/60 border border-red-500/50 text-red-200 hover:text-white font-extrabold uppercase tracking-wider text-xs transition-colors rounded-sm cursor-pointer shrink-0"
                    id="cta-emergencia-home"
                  >
                    <AlertTriangle className="mr-2 h-4 w-4 animate-pulse" />
                    Resolver Intimación / Bloqueo Urgente
                  </a>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: SOLUCIONES (Servicios Desglosados) */}
        {activeTab === 'soluciones' && (
          <section className="py-16 sm:py-24 animate-fadeIn">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Soluciones Title block */}
              <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 text-balance">
                <span className="text-xs uppercase font-extrabold tracking-[0.25em] text-amber-500 inline-block bg-slate-900 px-3 py-1 border border-slate-800">
                  Ingeniería Operativa
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                  Nuestras Soluciones de Ingeniería Fiscal & Coporativa
                </h1>
                <p className="text-slate-400 text-sm sm:text-base font-light">
                  Alineamos procesos técnicos, contables e impositivos para brindarle control ejecutivo y tranquilidad absoluta a la mesa de asambleas de su empresa.
                </p>
              </div>

              {/* Grid of Solutions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-left">
                
                {/* Solution 1 */}
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 bg-slate-950 border border-slate-850 text-amber-500 rounded-sm">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="serif-font text-lg font-bold text-white">Auditoría e Ingeniería Fiscal</h3>
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Cumplimiento Tributario</p>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6 text-xs text-slate-300">
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Planificación impositiva para grandes contribuyentes para minimizar legalmente el pago de IVA y Ganancias.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Auditoría técnica de Saldos a Favor inmovilizados en Ingresos Brutos (ARBA, AGIP, etc.) y solicitud de exención bancaria SIRCREB.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Respuestas institucionales ante requerimientos o inspecciones de ARCA y fiscos municipales.</li>
                  </ul>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">PLAN INICIAL DE ACCESO</span>
                    <a href={getWhatsAppLink("Hola Estudio CLF, requiero agendar una Auditoría e Ingeniería Fiscal para mi empresa.")} className="text-xs font-bold text-amber-500 hover:underline">Consultar Solución &rarr;</a>
                  </div>
                </div>

                {/* Solution 2 */}
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 bg-slate-950 border border-slate-850 text-amber-500 rounded-sm">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="serif-font text-lg font-bold text-white">Constitución y Regulación Societaria</h3>
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Cuerpo Societario</p>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6 text-xs text-slate-300">
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Diseño societario a medida de S.R.L. y S.A. ante la Inspección General de Justicia (IGJ) o Direcciones Provinciales.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Redacción, mantenimiento y rubricado de libros anuales corporativos: actas, directorio, accionistas.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Fusión, escisión y transformación de empresas para resguardo de capital familiar.</li>
                  </ul>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">ESTRUCTURA LEGAL SÓLIDA</span>
                    <a href={getWhatsAppLink("Hola Estudio CLF, estoy interesado en constituir o reordenar legalmente mi Sociedad.")} className="text-xs font-bold text-amber-500 hover:underline">Consultar Solución &rarr;</a>
                  </div>
                </div>

                {/* Solution 3 */}
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 bg-slate-950 border border-slate-850 text-amber-500 rounded-sm">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="serif-font text-lg font-bold text-white">Consultoría Financiera y Costos</h3>
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Control Operativo</p>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6 text-xs text-slate-300">
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Diseño e implementación de tableros de control de gestión mensual con indicadores directivos claros.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Análisis pormenorizado del punto de equilibrio real de productos/servicios en ambiente inflacionario.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Confección estratégica de Flujos de Caja (Cash-Flow) reales proyectivos a 60-90-180 días.</li>
                  </ul>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">MEDICIÓN DE ALTA DIRECCIÓN</span>
                    <a href={getWhatsAppLink("Hola Estudio CLF, necesito asesoramiento en control de gestión o flujos de caja.")} className="text-xs font-bold text-amber-500 hover:underline">Consultar Solución &rarr;</a>
                  </div>
                </div>

                {/* Solution 4 */}
                <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-sm hover:border-slate-700 transition-all">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 bg-slate-950 border border-slate-850 text-amber-500 rounded-sm">
                      <Users className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="serif-font text-lg font-bold text-white">Liquidación de Haberes y Sindicatos</h3>
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Capital Humano Blindado</p>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6 text-xs text-slate-300">
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Liquidación integral de nóminas comerciales e industriales bajo múltiples paritarias provinciales de forma mensual.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Carga y validación en Libro de Sueldos Digital de ARCA e interconexión remota con F.931.</li>
                    <li className="flex items-start"><span className="text-amber-500 mr-2 font-bold">•</span> Defensa calificada de la empresa ante inspecciones sindicales de Comercio, UOM, SUTERH, etc.</li>
                  </ul>
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">BLINDAJE DOCUMENTAL</span>
                    <a href={getWhatsAppLink("Hola Estudio CLF, me interesa delegar y blindar la liquidación salarial de mi personal.")} className="text-xs font-bold text-amber-500 hover:underline">Consultar Solución &rarr;</a>
                  </div>
                </div>

              </div>

              {/* Interactive Tax Optimizer Calculator Simulator to engage prospective corporate clients */}
              <div className="max-w-4xl mx-auto bg-slate-900 border-2 border-slate-800 p-6 sm:p-10 rounded-sm text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none"></div>
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <h3 className="serif-font text-xl font-bold text-white flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-amber-500" />
                      Estimador de Impacto de Saldos Impositivos Inmovilizados
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Descubra de forma conservadora el costo financiero del capital que los fiscos retienen de su facturación bruta hoy en Argentina.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">Facturación Bruta Anual Estimada:</label>
                        <select 
                          value={annualRevenueRange}
                          onChange={(e) => setAnnualRevenueRange(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-sm p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="low">Menos de $50 Millones anuales (Monotributo/Inscripto inicial)</option>
                          <option value="mid">Entre $50 Millones y $300 Millones anuales (S.R.L. mediana)</option>
                          <option value="high">Más de $300 Millones anuales (Corporativa S.A.)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">¿Tiene saldos a favor inmovilizados (Ingresos Brutos/IVA)?</label>
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={() => setHasSaldosAFavor(true)}
                            className={`flex-1 py-2 text-xs font-bold rounded-sm border ${hasSaldosAFavor ? 'border-amber-500 bg-amber-500/15 text-amber-400' : 'border-slate-850 text-slate-400'}`}
                          >
                            Sí, acumulo saldos
                          </button>
                          <button
                            type="button"
                            onClick={() => setHasSaldosAFavor(false)}
                            className={`flex-1 py-2 text-xs font-bold rounded-sm border ${!hasSaldosAFavor ? 'border-amber-500 bg-amber-500/15 text-amber-400' : 'border-slate-850 text-slate-400'}`}
                          >
                            No / Lo desconozco
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-6 border border-slate-850/80 rounded-sm flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider block">ANÁLISIS DE EFICIENCIA OPERATIVA:</span>
                        <div className="text-2xl font-bold font-mono text-amber-500">
                          {annualRevenueRange === 'low' && hasSaldosAFavor ? 'Peligro de Descapitalización' : ''}
                          {annualRevenueRange === 'mid' && hasSaldosAFavor ? 'Pérdida de Capital Estimada: ~32%' : ''}
                          {annualRevenueRange === 'high' && hasSaldosAFavor ? 'Fuga Financiera Impositiva Severa' : ''}
                          {!hasSaldosAFavor ? 'Monitoreo Preventivo Requerido' : ''}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {annualRevenueRange === 'high' && hasSaldosAFavor 
                            ? 'Bajo el régimen societario S.A., los fiscos retienen saldos a favor multimillonarios que devoran reservas líquidas. Es imperioso activar recursos administrativos de exclusión inmediata.' 
                            : 'Toda inmovilización de saldos a favor impositivos expone la salud financiera de los socios directores. Con una correcta ingeniería fiscal preventiva de CLF, es viable recuperar fluidez de caja.'}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-900 mt-4">
                        <p className="text-[10px] text-slate-500 italic mb-3">La simulación refleja promedios bancarios estimativos de tasas del Banco Nación Argentina.</p>
                        <a 
                          href={getWhatsAppLink(`Hola Estudio CLF, realicé la simulación del indicador financiero impositivo. Facturo rango medio/alto con saldo impositivo a favor y me interesa coordinar consultas de diagnóstico inicial.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold uppercase tracking-wider text-xs rounded-sm block cursor-pointer transition-colors"
                        >
                          Diagnosticar Mi Saldo Impositivo de inmediato
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* VIEW 3: EMPRESAS (S.R.L. / S.A.) */}
        {activeTab === 'empresas' && (
          <section className="py-16 sm:py-24 animate-fadeIn">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
              
              {/* Category banner */}
              <div className="space-y-4">
                <span className="inline-flex px-3 py-1 font-bold text-xs uppercase bg-amber-500/10 border border-amber-500/20 text-amber-400 tracking-[0.2em]">
                  Área Corporativa Societaria • CLF Premium
                </span>
                <h1 className="serif-font text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                  Auditoría, Balances Certificados e Ingeniería Fiscal de Alta Gama para S.R.L. y S.A.
                </h1>
                <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
                  Las personas jurídicas operan bajo dinámicas impositivas y legales totalmente ajenas a un contribuyente individual. Exigen informes contables precisos, mantenimiento preventivo de libros y una protección de firmas integral para coordinar asambleas seguras.
                </p>
              </div>

              {/* Balances e ingeniería card highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                
                <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4 rounded-sm">
                  <h3 className="serif-font text-lg font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-amber-500" />
                    Balances de Ejercicio & Auditoría
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Confeccionamos Estados Contables según las Normas Contables Profesionales vigentes (RT54), listos para certificación ante el Consejo Profesional de Ciencias Económicas (CPCE) correspondiente, resguardando la elegibilidad bancaria para la obtención de créditos.
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4 rounded-sm">
                  <h3 className="serif-font text-lg font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-amber-500" />
                    Ingeniería Fiscal Societaria
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Evaluamos el encuadre tributario de ingresos brutos multisectoriales. Eliminamos saldos inmovilizados, controlamos saldos a favor de IVA acumulados de forma improductiva e implementamos regímenes de retención óptimos homologados por la normativa federal.
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4 rounded-sm">
                  <h3 className="serif-font text-lg font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-amber-500" />
                    Mantenimiento de Libros Corporativos
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    La omisión de libros rubricados pone en vilo la validez legal del directorio societario. Llevamos el control exacto de Actas de Reuniones constitucionales del Directorio, Registro de Accionistas, Libros de Depósito de Acciones y Asambleas al día.
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4 rounded-sm">
                  <h3 className="serif-font text-lg font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-amber-500" />
                    Gestión Integral de Flujo Socios
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Alineamos de forma impositiva el retiro de dividendos, honorarios del directorio asignados en asamblea, aportes irrevocables de capital y préstamos de socios para evitar encuadres nocivos de distribución de utilidades ficticias.
                  </p>
                </div>

              </div>

              {/* BOTÓN DE CONVERSIÓN #2 (Perfil Corporativo) */}
              <div className="p-8 bg-slate-900/60 border border-amber-500/20 text-center rounded-sm max-w-3xl mx-auto space-y-6">
                <span className="text-[10px] uppercase tracking-widest text-amber-500 font-extrabold block">Asesoramiento Corporativo en un click</span>
                <h3 className="serif-font text-xl sm:text-2xl font-bold text-white">¿Su empresa societaria requiere auditoría contable o fiscal?</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                  Conecte con nuestro equipo para estructurar una Auditoría Corporativa inicial de diagnóstico exhaustivo. Blindamos su S.R.L. o S.A. ante fiscos y sindicatos.
                </p>
                <a 
                  href={getWhatsAppLink(cta_2_Msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-505 hover:from-amber-500 hover:to-amber-400 hover:text-slate-950 font-bold uppercase tracking-wider text-xs transition-colors rounded-sm cursor-pointer border border-amber-400/40 text-white"
                  id="cta-corporativo-empresas"
                >
                  Solicitar Auditoría Corporativa
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>

            </div>
          </section>
        )}

        {/* VIEW 4: AUTÓNOMOS */}
        {activeTab === 'autonomos' && (
          <section className="py-16 sm:py-24 animate-fadeIn">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
              
              {/* Category banner */}
              <div className="space-y-4">
                <span className="inline-flex px-3 py-1 font-bold text-xs uppercase bg-amber-500/10 border border-amber-500/20 text-amber-400 tracking-[0.2em]">
                  Responsables Inscriptos • CLF Autónomos
                </span>
                <h1 className="serif-font text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                  La Transición hacia Responsable Inscripto sin Destruir Flujo o Capital Neto
                </h1>
                <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
                  Para el profesional autónomo o comerciante, superar el límite del Monotributo y recaer en Responsable Inscripto (R.I.) es catalogado como una pesadilla impositiva. Nosotros neutralizamos el golpe con ingeniería tributaria preventiva, cálculo estratégico de IVA, deducción de costos operativos y mitigación sistemática de retenciones bancarias.
                </p>
              </div>

              {/* Informative Grid for Autónomos columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-sm space-y-3">
                  <span className="p-2 bg-slate-950 border border-slate-850 text-amber-500 inline-block rounded-sm mb-2">
                    <Info className="h-5 w-5" />
                  </span>
                  <h3 className="serif-font text-base font-bold text-white">Transición Ordenada</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Evitamos exclusiones automáticas destructivas de ARCA. Evaluamos el momento fiscal exacto del año para formalizar el traspaso voluntario, optimizando el aprovechamiento de créditos fiscales previstos en la ley para nuevos inscriptos.
                  </p>
                </div>

                <div className="p-6 bg-slate-900 border border-slate-800 rounded-sm space-y-3">
                  <span className="p-2 bg-slate-950 border border-slate-850 text-amber-500 inline-block rounded-sm mb-2">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <h3 className="serif-font text-base font-bold text-white">Optimización del IVA</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    ¿Está pagando fortunas de Impuesto al Valor Agregado mensual? Analizamos detenidamente cada factura de compra y servicios para cargar saldos legítimamente deducibles, resguardando la estricta relación de causalidad exigida con su profesión.
                  </p>
                </div>

                <div className="p-6 bg-slate-900 border border-slate-800 rounded-sm space-y-3">
                  <span className="p-2 bg-slate-950 border border-slate-850 text-amber-500 inline-block rounded-sm mb-2">
                    <Lock className="h-5 w-5" />
                  </span>
                  <h3 className="serif-font text-base font-bold text-white font-semibold">Mitigación de Retenciones</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    El sistema retentivo SIRCREB/SIRTAC suele aplicar alícuotas excesivas sobre cuentas cruzadas de autónomos. Ofrecemos gestiones preventivas para adecuar padrones provinciales, reduciendo la exposición al mínimo legal.
                  </p>
                </div>

              </div>

              {/* BOTÓN DE CONVERSIÓN #3 (Perfil Autónomo/Comercial) */}
              <div className="p-8 bg-slate-900/60 border border-amber-500/20 text-center rounded-sm max-w-3xl mx-auto space-y-6">
                <span className="text-[10px] uppercase tracking-widest text-amber-500 font-extrabold block">Optimice sus cuentas hoy</span>
                <h3 className="serif-font text-xl sm:text-2xl font-bold text-white">¿Siente que trabaja solo para pagar tasas e IVA?</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                  Póngase en contacto con contadores profesionales para auditar sus cuentas y programar una liquidación optimizada que mantenga su flujo de dinero a salvo.
                </p>
                <a 
                  href={getWhatsAppLink(cta_3_Msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold uppercase tracking-wider text-xs transition-colors rounded-sm cursor-pointer shadow-lg shadow-amber-500/5 whitespace-nowrap"
                  id="cta-autonomo-inscripto"
                >
                  Optimizar mi Liquidación Mensual
                  <ArrowRight className="ml-2 h-4 w-4 text-slate-950" />
                </a>
              </div>

            </div>
          </section>
        )}

        {/* VIEW 5: NOSOTRAS (Confianza Humana & Visión del Estudio) */}
        {activeTab === 'nosotras' && (
          <section className="py-16 sm:py-24 animate-fadeIn">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
              
              {/* Profile Intro banner */}
              <div className="space-y-4">
                <span className="inline-flex px-3 py-1 font-bold text-xs uppercase bg-amber-500/10 border border-amber-500/20 text-amber-400 tracking-[0.2em]">
                  Nuestra Trayectoria • Confianza Humana
                </span>
                <h1 className="serif-font text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                  Las Profesionales Detrás de su Tranquilidad Corporativa
                </h1>
                <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed">
                  En el Estudio Contable CLF entendemos que detrás de cada declaración tributaria, balance de ejercicio y sueldo liquidado, hay una historia de esfuerzo y el patrimonio de su familia. Nos enfocamos en proveer un trato corporativo directo sin intermediarios burocráticos.
                </p>
              </div>

              {/* Human-centric values cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-sm space-y-4">
                  <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                    <span className="p-2 bg-slate-950 border border-slate-850 rounded-sm text-amber-500">
                      <Award className="h-5 w-5" />
                    </span>
                    <h3 className="serif-font text-base sm:text-lg font-bold text-white">Directoras Socias en Argentina</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    Graduadas en instituciones de ciencias económicas nacionales de renombre, con especializaciones en asesoría fiscal empresaria y planificación tributaria. Sumamos años brindando soluciones de alto calibre a asambleas de socios, S.R.L. y S.A.
                  </p>
                </div>

                <div className="p-6 bg-slate-900 border border-slate-800 rounded-sm space-y-4">
                  <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                    <span className="p-2 bg-slate-950 border border-slate-850 rounded-sm text-amber-500">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <h3 className="serif-font text-base sm:text-lg font-bold text-white">Defensa Activa Proactiva</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    No somos espectadores de sus impuestos. Monitoreamos diariamente las notificaciones del Sistema de Cuentas Tributarias de ARCA para prever contingencias o embargos antes de que sucedan, garantizando seguridad continua.
                  </p>
                </div>

              </div>

              {/* Editorial Blockquote text */}
              <div className="p-8 bg-slate-900/40 rounded-sm border-l-4 border-amber-500 italic max-w-3xl mx-auto space-y-2 text-slate-300 text-xs sm:text-sm">
                <p>
                  "No nos conformamos con ser liquidadores tradicionales de impuestos. Buscamos resguardar su esfuerzo, optimizar exenciones legales y asegurar que cada peso ganado impacte directamente en el flujo de caja del negocio."
                </p>
                <p className="text-[10px] uppercase tracking-wider font-extrabold text-amber-500 not-italic pt-1">
                  — Directiva Coordinadora, Estudio Contable CLF
                </p>
              </div>

              {/* Conversion block for diagnostic appointment scheduled on WhatsApp */}
              <div className="pt-8 text-center space-y-4">
                <h3 className="serif-font text-xl font-bold text-white">¿Desea coordinar una Auditoría o Reunión Preliminar?</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Agende una reunión formal presencial o mediante videoconferencia remota de diagnóstico. Analizaremos su estatus de balances fiscales actual.
                </p>
                <div className="pt-2">
                  <a 
                    href={getWhatsAppLink("Hola Estudio Contable CLF, me interesa agendar una consulta de diagnóstico preliminar presencial o por videollamada para analizar mis balance o carga impositiva.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-4.5 bg-amber-500 text-slate-950 hover:bg-amber-400 font-extrabold tracking-widest text-xs uppercase transition-colors rounded-sm cursor-pointer shadow-lg shadow-amber-500/5 border border-amber-400"
                  >
                    Agendar reunión de diagnóstico
                  </a>
                </div>
              </div>

            </div>
          </section>
        )}

      </main>

      {/* 5. SEGUNDO LLAMADO A LA ACCIÓN (El Cierre / Conversión #2 contextual) */}
      <footer className="bg-slate-950 border-t border-slate-900 mt-20 pt-16 pb-12 relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500 block">
                AUDITORÍA PRELIMINAR DE ENCUADRE FISCAL
              </span>
              <h2 className="serif-font text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                Impulse el blindaje impositivo de su organización hoy mismo
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl font-light">
                Agende una auditoría inicial de encuadre tributario. Analizamos la situación societaria frente a ARCA, determinamos la existencia de saldos inmovilizados SIRCREB y blindamos documentalmente el legajo de su capital humano para repeler multas laborales paritarias de inmediato.
              </p>
            </div>

            <div className="lg:col-span-5 text-center lg:text-right">
              <a 
                href={getWhatsAppLink("Hola Estudio Contable CLF, deseo coordinar mi auditoría de diagnóstico inicial. Requiero analizar balances e impuestos de mi empresa.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-extrabold uppercase tracking-widest text-xs transition-transform hover:scale-102 rounded-sm shadow-xl shadow-amber-500/10 cursor-pointer"
                id="cta-cierre-auditoria"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar Consulta de Diagnóstico
              </a>
            </div>
          </div>

          {/* 6. FOOTER CORPORATIVO (Datos, links, CUIT y cobertura) */}
          <div className="border-t border-slate-900 pt-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-left text-xs text-slate-400">
            
            {/* Column 1: CLF brand & mission detail */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-slate-900 border border-slate-800 w-8 h-8 flex items-center justify-center rounded-sm">
                  <span className="serif-font text-amber-500 font-bold text-sm tracking-widest">CLF</span>
                </div>
                <span className="serif-font font-bold tracking-[0.15em] text-white text-sm">ESTUDIO CONTABLE CLF</span>
              </div>
              <p className="text-slate-500 leading-relaxed text-[11px]">
                Brindamos servicios de alta gama combinando rigor impositivo, ingeniería jurídica societaria y control financiero de C-Level para empresarios exigentes en la República Argentina.
              </p>
              <div className="text-[10px] text-slate-500">
                CUIT del Estudio: <strong className="text-slate-400 font-mono">30-71824563-9</strong>
              </div>
            </div>

            {/* Column 2: Quick Links Navigation triggers */}
            <div className="space-y-4">
              <h4 className="serif-font text-white font-medium tracking-wider uppercase text-xs">Secciones de Navegación</h4>
              <ul className="space-y-2">
                <li><button onClick={() => navigateTo('home')} className="hover:text-amber-500 transition-colors cursor-pointer text-[11px]">Volver al Inicio (Home)</button></li>
                <li><button onClick={() => navigateTo('soluciones')} className="hover:text-amber-500 transition-colors cursor-pointer text-[11px]">Nuestras Soluciones impositivas</button></li>
                <li><button onClick={() => navigateTo('empresas')} className="hover:text-amber-500 transition-colors cursor-pointer text-[11px]">S.R.L. & S.A. Corporativa</button></li>
                <li><button onClick={() => navigateTo('autonomos')} className="hover:text-amber-500 transition-colors cursor-pointer text-[11px]">Responsables Inscriptos</button></li>
                <li><button onClick={() => navigateTo('nosotras')} className="hover:text-amber-500 transition-colors cursor-pointer text-[11px]">Nuestra Confianza Humana</button></li>
              </ul>
            </div>

            {/* Column 3: Contact & Cobertura details requested */}
            <div className="space-y-4">
              <h4 className="serif-font text-white font-medium tracking-wider uppercase text-xs">Áreas de Cobertura</h4>
              <ul className="space-y-2 text-[11px]">
                <li className="flex items-start"><MapPin className="h-3.5 w-3.5 text-amber-500 mr-2 shrink-0 mt-0.5" /> Ciudad Autónoma de Buenos Aires (CABA)</li>
                <li className="flex items-start"><MapPin className="h-3.5 w-3.5 text-slate-600 mr-2 shrink-0 mt-0.5" /> Provincia de Buenos Aires (Área San Isidro / GBA Norte)</li>
                <li className="flex items-start"><MapPin className="h-3.5 w-3.5 text-slate-600 mr-2 shrink-0 mt-0.5" /> Coordinación remota Convenio Multilateral nacional</li>
                <li className="flex items-start"><MapPin className="h-3.5 w-3.5 text-slate-600 mr-2 shrink-0 mt-0.5" /> Oficinas de Enlace en Alvear & Av. del Libertador</li>
              </ul>
            </div>

            {/* Column 4: Legales & Privacy links */}
            <div className="space-y-4">
              <h4 className="serif-font text-white font-medium tracking-wider uppercase text-xs">Información Normativa</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Nuestros dictámenes tributarios y de consultoría cumplen de forma estricta con las disposiciones dictadas por la Ley de Procedimiento Tributario (N° 11.683) y resoluciones generales de ARCA (ex AFIP) vigentes.
              </p>
              <button 
                onClick={handlePrivacyModalToggle}
                className="text-xs font-bold text-amber-500 hover:text-amber-400 underline block text-left cursor-pointer"
              >
                Términos, Condiciones & Privacidad
              </button>
            </div>

          </div>

          {/* Golden footer copy bar */}
          <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500">
            <p>© 2026 Estudio Contable CLF Argentina. Todos los derechos reservados.</p>
            <div className="flex space-x-4">
              <span>Normas Colegiadas CPCE</span>
              <span>•</span>
              <span>Protección SSL Anti-búnker impositivo</span>
            </div>
          </div>

        </div>
      </footer>

      {/* TÉRMINOS Y CONDICIONES DE PRIVACIDAD OBLIGATORIOS MODAL */}
      {isPrivacyModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-55 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-sm max-w-2xl w-full max-h-[85vh] overflow-y-auto space-y-6 text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2">
                <Lock className="h-5 w-5 text-amber-500" />
                <h3 className="serif-font text-lg font-bold text-white">Términos, Condiciones & Privacidad Impositiva Obligatoria</h3>
              </div>
              <button 
                onClick={handlePrivacyModalToggle}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300 leading-relaxed font-light">
              <p>
                <strong>1. Compromiso de Confidencialidad Profesional:</strong> En cumplimiento estricto con las normativas vigentes del Consejo Profesional de Ciencias Económicas de la Ciudad Autónoma de Buenos Aires y Leyes Federales Argentinas, el Estudio Contable CLF garantiza el resguardo milimétrico de la información societaria o individual provista por medio de este portal de preventa o sus canales certificados de WhatsApp.
              </p>
              <p>
                <strong>2. Alcance Limitado de la Simulación Técnica:</strong> Los resultados arrojados por simuladores o cuestionarios interactivos de este sitio web revisten un carácter puramente orientador, estimativo y genérico. No constituyen en ningún caso un dictamen contable definitivo, estudio de costo o planificación fiscal vinculante. El asesoramiento contable profesional requiere de un análisis concreto y documentado del legajo impositivo institucional de manera personalizada.
              </p>
              <p>
                <strong>3. Transparencia Fiscal de Enlaces Corporativos:</strong> Los botones informativos y vínculos redirigen a la aplicación informática de mensajería instantánea WhatsApp de titularidad confidencial de nuestras directoras de enlace. Todo intercambio posterior de datos sensibles de CUIT, claves fiscales de ARCA (ex AFIP) o balances certificados se conducirá bajo contratos privados de resguardo de información recíproca.
              </p>
              <p>
                <strong>4. Propiedad del Contenido e Identidad Digital:</strong> Toda la propiedad intelectual y el material literario volcado en este sitio, referenciado a la marca "Estudio Contable CLF", se halla protegido por leyes de marcas nacionales. Queda terminantemente prohibida la reproducción parcial para fines comerciales sin la expresa firma de nuestro apoderado contable institucional.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button 
                onClick={handlePrivacyModalToggle}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-widest rounded-sm cursor-pointer"
              >
                He leído y acepto los términos impositivos
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
