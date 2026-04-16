import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, MessageSquare, Code, Rocket, Check, CircleDollarSign, Users, Award, Instagram, Github } from 'lucide-react';

import heroVideo from '../assets/Liquid_glass_motion_202604101655 (online-video-cutter.com).mp4';
import glassRight from './assets/glass_shape_right.png';
import glassLeft from './assets/glass_shape_left.png';
import Portfolio from './components/Portfolio';
import Cta from './components/Cta';

const technologies1 = [
  { slug: 'meta', name: 'Meta Ads' },
  { slug: 'adobe', name: 'Adobe' },
  { slug: 'react', name: 'React' },
  { slug: 'supabase', name: 'Supabase' },
  { slug: 'anthropic', name: 'Claude AI' },
  { slug: 'html5', name: 'HTML5' },
  { slug: 'googleads', name: 'Google Ads' },
  { slug: 'googleanalytics', name: 'Analytics' },
];

const technologies2 = [
  { slug: 'openai', name: 'OpenAI' },
  { slug: 'threedotjs', name: 'Three.js' },
  { slug: 'figma', name: 'Figma' },
  { slug: 'google', name: 'Google' },
  { slug: 'canva', name: 'Canva' },
  { slug: 'hostinger', name: 'Hostinger' },
  { slug: 'firebase', name: 'Firebase' },
  { slug: 'github', name: 'GitHub' },
];

function AnimatedStat({ prefix = "", end, suffix = "" }: { prefix?: string, end: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(ease * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [hasStarted, end]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close menu on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  // Handle sticky header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white font-sans selection:bg-white/30 selection:text-black overflow-x-hidden">
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[100] md:hidden">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            ></motion.div>
            
            {/* Sidebar */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 w-[85%] h-full bg-[#050505] border-l border-white/5 p-10 flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center mb-20">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-8 h-8 text-white" />
                  <span className="text-2xl font-black tracking-tighter uppercase">Absolut</span>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="p-4 text-white bg-white/5 rounded-full border border-white/10 active:scale-95 transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <nav className="flex flex-col gap-10">
                {[
                  { name: 'Início', href: '#' },
                  { name: 'Portfolio', href: '#portfolio' },
                  { name: 'Processo', href: '#processo' },
                  { name: 'Serviços', href: '#servicos' },
                  { name: 'Contato', href: '#contato' }
                ].map((item, i) => (
                  <motion.a 
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-4xl font-bold tracking-tighter text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </motion.a>
                ))}
              </nav>
              
              <div className="mt-auto pt-10 border-t border-white/5">
                <p className="text-[10px] font-bold tracking-[0.3em] text-gray-500 uppercase mb-8">Redes Sociais</p>
                <div className="flex gap-10">
                  <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
                    <Instagram className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-widest px-2 py-1 rounded-md group-hover:bg-white/5">Insta</span>
                  </a>
                  <a href="https://wa.me/5562992499722" target="_blank" className="flex items-center gap-2 text-gray-400 hover:text-[#00FF66] transition-colors group">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-widest px-2 py-1 rounded-md group-hover:bg-[#00FF66]/10">WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECTION 1: HERO */}
      <section id="inicio" className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            preload="auto"
            className="w-full h-full object-cover opacity-50"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
          {/* Gradient overlay to fade to black at the bottom for smooth transition */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black"></div>
        </div>
        {/* Navbar */}
        <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            <span className="text-xl font-bold tracking-tighter uppercase">Absolut</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] text-gray-400 uppercase">
            <a href="#inicio" className="hover:text-white transition-colors">Início</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#processo" className="hover:text-white transition-colors">Processo</a>
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
          </div>

          <div className="flex items-center gap-4">
             <button 
              onClick={() => setIsMenuOpen(true)}
              aria-label="Abrir menu"
              className="p-3 text-gray-300 hover:text-white transition-colors border border-white/10 rounded-xl md:hidden bg-white/5 backdrop-blur-sm"
            >
              <Menu className="w-6 h-6" />
            </button>
            <a 
              href="https://wa.me/5562992499722"
              target="_blank"
              className="hidden md:flex bg-white text-black px-6 py-2.5 rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-[#00FF66] transition-colors"
            >
              Começar Projeto
            </a>
          </div>
        </nav>

        {/* Hero Content */}
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pb-24 mt-0 md:pt-0">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] sm:text-xs font-mono tracking-wider text-gray-300 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            NOVO: AGÊNCIA DE WEB DESIGN COM IA
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-[80px] lg:leading-[80px] font-bold tracking-tight max-w-5xl mb-8">
            Uma <span className="font-serif italic text-gray-300">Nova Era</span> de <br className="hidden md:block" /> Experiências Digitais
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
            Criamos landing pages, sites e sistemas digitais para empresários que querem parar de improvisar e começar a crescer de verdade. Design, estratégia e copy — tudo no mesmo lugar.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="https://wa.me/5562992499722" 
              target="_blank"
              className="px-8 py-3.5 bg-white text-black rounded-md text-sm font-bold tracking-wide hover:bg-gray-200 transition-colors w-full sm:w-auto uppercase text-center"
            >
              Começar Agora
            </a>
            <a 
              href="#portfolio"
              className="px-8 py-3.5 bg-[#111] text-white border border-white/10 rounded-md text-sm font-bold tracking-wide hover:bg-white/5 transition-colors w-full sm:w-auto uppercase text-center"
            >
              Explorar Portfolio
            </a>
          </div>
        </main>
      </section>

      {/* SECTION 2: HOW IT WORKS */}
      <section id="processo" className="relative z-10 bg-black pt-32 pb-40 px-6 md:px-12 border-t border-white/5">
        
        {/* Decorative Glass Aura - Center/Right */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/2 w-[800px] h-[800px] opacity-20 mix-blend-screen pointer-events-none"
          style={{ 
            WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 70%)',
            maskImage: 'radial-gradient(circle at center, black 0%, transparent 70%)' 
          }}
        >
          <img src={glassRight} alt="" loading="lazy" className="w-full h-full object-cover scale-150" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20 flex flex-col items-center">
            <span className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase mb-4">
              Como Funciona
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[80px] lg:leading-[80px] font-bold tracking-tight mb-6">
              3 Passos. Sem mistério.
            </h2>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl">
              Do primeiro contato à entrega do projeto, você sabe exatamente o que acontece em cada fase.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop only) */}
            <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"></div>
            
            {/* Card 1 */}
            <div className="bg-[#070707] border border-white/5 hover:border-white/20 rounded-2xl p-8 md:p-10 relative z-10 transition-all duration-300 group flex flex-col h-full shadow-xl">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
                <span className="text-6xl font-medium text-white/5 group-hover:text-white/10 transition-colors">01</span>
              </div>
              
              <h4 className="text-gray-400 text-[10px] md:text-xs font-bold tracking-[0.15em] mb-4 uppercase">Diagnóstico Estratégico</h4>
              <h3 className="text-3xl font-medium tracking-tight mb-5">A Gente Conversa</h3>
              <p className="text-gray-400 leading-relaxed mb-10 pb-8">
                Você fala, a gente ouve. Entendemos seu negócio, seu público e o que você quer alcançar. Sem enrolação — em poucos dias você já sabe exatamente o que vai ser feito, como e por quê.
              </p>
              
              <div className="flex items-center gap-3 text-white text-sm font-medium mt-auto pt-6 border-t border-white/5">
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>Sem custo nessa etapa.</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#070707] border border-white/5 hover:border-white/20 rounded-2xl p-8 md:p-10 relative z-10 transition-all duration-300 group flex flex-col h-full shadow-xl">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <span className="text-6xl font-medium text-white/5 group-hover:text-white/10 transition-colors">02</span>
              </div>
              
              <h4 className="text-gray-400 text-[10px] md:text-xs font-bold tracking-[0.15em] mb-4 uppercase">Desenvolvimento</h4>
              <h3 className="text-3xl font-medium tracking-tight mb-5">A Gente Constrói</h3>
              <p className="text-gray-400 leading-relaxed mb-10 pb-8">
                Design, código, copy, estratégia — tudo na mesma linha de produção. Você acompanha cada etapa e dá aprovações. O resultado é construído com base no que realmente vai vender.
              </p>
              
              <div className="flex items-center gap-3 text-white text-sm font-medium mt-auto pt-6 border-t border-white/5">
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>Prazo cumprido. Sempre.</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#070707] border border-white/5 hover:border-white/20 rounded-2xl p-8 md:p-10 relative z-10 transition-all duration-300 group flex flex-col h-full shadow-xl">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                  <Rocket className="w-7 h-7 text-white" />
                </div>
                <span className="text-6xl font-medium text-white/5 group-hover:text-white/10 transition-colors">03</span>
              </div>
              
              <h4 className="text-gray-400 text-[10px] md:text-xs font-bold tracking-[0.15em] mb-4 uppercase">Lançamento e Suporte</h4>
              <h3 className="text-3xl font-medium tracking-tight mb-5">A Gente Entrega</h3>
              <p className="text-gray-400 leading-relaxed mb-10 pb-8">
                Seu projeto vai ao ar revisado, testado e pronto para converter. E a gente não some — ficamos disponíveis pra você entender tudo e fazer os primeiros ajustes sem stress.
              </p>
              
              <div className="flex items-center gap-3 text-white text-sm font-medium mt-auto pt-6 border-t border-white/5">
                <Check className="w-5 h-5 flex-shrink-0" />
                <span>Você tem o controle total.</span>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 flex justify-center">
            <a 
              href="#portfolio"
              className="px-10 py-5 bg-white text-black rounded-md text-sm font-bold tracking-wide hover:bg-gray-200 transition-colors uppercase text-center"
            >
              Ver o que fazemos
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3: NUMBERS */}
      <section className="relative z-10 bg-black py-32 border-y border-white/5 overflow-hidden">
        
        {/* Decorative Glass Aura - Center/Left */}
        <div 
          className="absolute top-1/2 right-1/2 translate-x-1/4 -translate-y-1/2 w-[800px] h-[800px] opacity-20 mix-blend-screen pointer-events-none"
          style={{ 
            WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 70%)',
            maskImage: 'radial-gradient(circle at center, black 0%, transparent 70%)' 
          }}
        >
          <img src={glassLeft} alt="" loading="lazy" className="w-full h-full object-cover scale-150" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            
            <div className="flex flex-col items-center">
              <div className="text-gray-400 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4">
                Execução Real
              </div>
              <div className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-4">
                <AnimatedStat end={100} suffix="+" />
              </div>
              <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                Clientes Impactados
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-gray-400 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4">
                Resultados Gerados
              </div>
              <div className="text-6xl md:text-8xl font-black tracking-tighter text-[#00FF66] mb-4">
                <AnimatedStat prefix="R$" end={500} suffix="K+" />
              </div>
              <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                Em Faturamento Direto
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="text-gray-400 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4">
                Nível de Satisfação
              </div>
              <div className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-4 tabular-nums">
                5<span className="text-3xl md:text-5xl text-gray-600">/5</span>
              </div>
              <div className="text-gray-500 text-sm font-bold uppercase tracking-widest">
                Nota Máxima no Google
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: PORTFOLIO */}
      <div id="portfolio">
        <Portfolio />
      </div>

      {/* SECTION 4: TECHNOLOGIES */}
      <section id="servicos" className="relative z-10 bg-black pt-20 pb-32 overflow-hidden">
        
        {/* Decorative Glass Aura - Center Base */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] opacity-[0.15] mix-blend-screen pointer-events-none"
          style={{ 
            WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 60%)',
            maskImage: 'radial-gradient(circle at center, black 0%, transparent 60%)' 
          }}
        >
          <img src={glassRight} alt="" loading="lazy" className="w-full h-full object-cover scale-125" />
        </div>

        <div className="mt-40 mb-10 w-full overflow-hidden relative z-10">
          
          <div className="text-center mb-16">
            <span className="text-gray-400 text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
              Tecnologias
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[80px] lg:leading-[80px] font-sans font-bold tracking-tighter uppercase text-white">
              Que Dominamos!
            </h2>
          </div>

          {/* Fade masks */}
          <div className="absolute left-0 top-[150px] bottom-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-[150px] bottom-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

          {/* Row 1 (LTR) */}
          <div className="flex whitespace-nowrap mb-12 w-fit animate-marquee">
            {/* Repeat content twice to ensure seamless loop */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16 md:gap-32 px-8 md:px-16 items-center">
                {technologies1.map((tech, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-4 opacity-50 hover:opacity-100 transition-opacity cursor-default group">
                    <img 
                      src={`https://cdn.simpleicons.org/${tech.slug}/9ca3af`}
                      alt={tech.name}
                      loading="lazy"
                      decoding="async"
                      onMouseOver={(e) => (e.currentTarget.src = `https://cdn.simpleicons.org/${tech.slug}/ffffff`)}
                      onMouseOut={(e) => (e.currentTarget.src = `https://cdn.simpleicons.org/${tech.slug}/9ca3af`)}
                      className="w-12 h-12 md:w-16 md:h-16 transition-colors duration-300" 
                    />
                    <span className="text-[10px] md:text-xs font-bold tracking-widest text-gray-500 group-hover:text-gray-300 uppercase">{tech.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Row 2 (RTL) */}
          <div className="flex whitespace-nowrap w-fit animate-marquee-reverse">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16 md:gap-32 px-8 md:px-16 items-center">
                {technologies2.map((tech, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-4 opacity-50 hover:opacity-100 transition-opacity cursor-default group">
                    <img 
                      src={`https://cdn.simpleicons.org/${tech.slug}/9ca3af`}
                      alt={tech.name}
                      loading="lazy"
                      decoding="async"
                      onMouseOver={(e) => (e.currentTarget.src = `https://cdn.simpleicons.org/${tech.slug}/ffffff`)}
                      onMouseOut={(e) => (e.currentTarget.src = `https://cdn.simpleicons.org/${tech.slug}/9ca3af`)}
                      className="w-12 h-12 md:w-16 md:h-16 transition-colors duration-300" 
                    />
                    <span className="text-[10px] md:text-xs font-bold tracking-widest text-gray-500 group-hover:text-gray-300 uppercase">{tech.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: CTA */}
      <div id="contato">
        <Cta />
      </div>

    </div>
  );
}
