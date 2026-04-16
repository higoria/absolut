import { motion } from 'framer-motion';
import { Play, ExternalLink, Check, CircleDollarSign, Users, Award, ArrowUpRight } from 'lucide-react';
import gateMarketingImg from '../assets/gate_marketing_mockup.png';
import proImagemImg from '../assets/pro_imagem_site_mockup.png';
import espacoFitImg from '../assets/espaco_fit_mockup_1776189693947.png';
import outsetaImg from '../assets/outseta_site_mockup.png';
import glassLeft from '../assets/glass_shape_left.png';

const projects = [
  {
    id: 1,
    title: "GATE: AGÊNCIA DE MARKETING COM IA",
    badge: "AGÊNCIA DE MARKETING COM IA",
    description: "Escalamos seu negócio com marketing, tecnologia e automação inteligente. Tráfego pago, IA, sites e sistemas integrados para elevar sua operação ao nível de escala máxima.",
    image: gateMarketingImg,
    tag: "Escala Máxima",
    link: "https://gatemarketing-xwxs.vercel.app/"
  },
  {
    id: 2,
    title: "PRO IMAGEM: VER COM CLAREZA MUDA TUDO",
    badge: "DIAGNÓSTICO MÉDICO",
    description: "Diagnósticos de imagem de alto padrão que entregam resultados precisos, rápidos e confiáveis. Decisões médicas com total segurança começam com um design impecável.",
    image: proImagemImg,
    tag: "Confiança e Precisão",
    link: "https://pro-imagem.vercel.app/"
  },
  {
    id: 3,
    title: "ESPAÇO FIT: TRANSFORME SEU CORPO",
    badge: "ACADEMIA & FITNESS",
    description: "Estrutura completa, atendimento humanizado. O resultado é construído com base no que realmente vai motivar o aluno. Mude sua vida com o design certo.",
    image: espacoFitImg,
    tag: "Conversão em Matriculas",
    link: "https://espacofit.net"
  },
  {
    id: 4,
    title: "OUTSETA: LAUNCH AND SCALE YOUR MEMBERSHIP",
    badge: "SAAS - USA (INTERNATIONAL)",
    description: "Everything you need to grow, from payments and protected content to CRM and email. Um projeto com padrão internacional de escala e performance.",
    image: outsetaImg,
    tag: "Padrão Internacional Gringo",
    link: "https://www.outseta.com/"
  }
];

export default function Portfolio() {
  return (
    <section className="relative z-10 bg-black text-white py-24 px-6 md:px-12 border-t border-white/5 overflow-hidden">
      
      {/* Decorative Glass Aura - Center Base */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] opacity-20 mix-blend-screen pointer-events-none"
        style={{ 
          WebkitMaskImage: 'radial-gradient(circle at center, black 0%, transparent 65%)',
          maskImage: 'radial-gradient(circle at center, black 0%, transparent 65%)' 
        }}
      >
        <img src={glassLeft} alt="" loading="lazy" className="w-full h-full object-cover scale-150 transform -scale-x-100" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#00FF66] text-xs font-bold tracking-[0.2em] uppercase mb-4 block"
          >
            Portfólio de Resultados
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-[80px] lg:leading-[80px] font-bold tracking-tighter uppercase"
          >
            Do Zero <br />
            Ao Irreversível.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mt-8 text-lg md:text-xl leading-relaxed"
          >
            Cada projeto aqui começou com um diagnóstico cirúrgico. O que você vê não é apenas design — é estratégia de posicionamento, copy de conversão e execução técnica que <span className="text-white font-semibold">move dinheiro de verdade.</span>
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-24 md:space-y-40">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 lg:gap-24 bg-[#0a0a0a] lg:bg-transparent border border-white/5 lg:border-transparent rounded-3xl lg:rounded-none overflow-hidden items-center`}
            >
              {/* Image Side */}
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver projeto ${project.title}`}
                className="w-full lg:flex-1 lg:w-full group relative cursor-pointer overflow-hidden lg:rounded-2xl lg:border lg:border-white/10 aspect-video block"
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-black/60 border border-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 group-hover:bg-[#00FF66]/20 group-hover:border-[#00FF66]/50 transition-all duration-300 z-10">
                    <Play className="w-6 h-6 md:w-8 md:h-8 text-white group-hover:text-[#00FF66] fill-current" />
                  </div>
                </div>
                {/* Badge corner */}
                <div className="absolute top-4 left-4 z-20">
                   <span className="px-3 py-1.5 bg-[#9333EA] text-white text-[10px] font-bold tracking-widest uppercase rounded-lg">
                    {project.badge}
                  </span>
                </div>
              </a>

              {/* Text Side */}
              <div className="w-full lg:flex-1 p-8 lg:p-0 space-y-6">
                <div>
                  <span className="text-[#00FF66] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-2 block">
                    {project.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                </div>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight uppercase">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-4">
                  <div className="inline-flex items-center gap-3 px-4 py-3 bg-[#050505] border border-white/5 rounded-lg w-fit">
                    <div className="w-2.5 h-2.5 bg-[#00FF66] rotate-45 rounded-[1px]" />
                    <span className="text-sm font-bold text-white">{project.tag}</span>
                  </div>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-medium group w-fit"
                  >
                    Visitar site
                    <ExternalLink className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Footer Section - Inspiration Photo 2 */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-40 bg-[#070707] border border-white/5 rounded-[2.5rem] p-8 md:p-16 text-center shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle Glow Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#00FF66]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          
          <span className="relative z-10 text-[#00FF66] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-6 block">
            Quase 3 anos de execução
          </span>
          <h2 className="relative z-10 text-4xl md:text-5xl lg:text-[80px] lg:leading-[80px] font-bold tracking-tighter uppercase mb-6">
            Centenas de Projetos. <br className="hidden md:block" />
            Uma única obsessão.
          </h2>
          <p className="relative z-10 text-gray-400 text-lg max-w-2xl mx-auto mb-12">
            Empresários, profissionais autônomos e startups em crescimento. Todos passaram pela Absolut e saíram com algo que o mercado não perdoa: <span className="text-white font-bold italic">vantagem real e irreversível.</span>
          </p>

          {/* Stats Bar */}
          <div className="relative z-10 flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full hover:bg-white/10 transition-colors">
              <Users className="w-5 h-5 text-[#00FF66]" />
              <span className="text-xs font-bold uppercase tracking-widest">+100 Clientes Impactados</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full hover:bg-white/10 transition-colors">
              <CircleDollarSign className="w-5 h-5 text-[#00FF66]" />
              <span className="text-xs font-bold uppercase tracking-widest">+R$ 500K em resultados</span>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-full hover:bg-white/10 transition-colors">
              <Award className="w-5 h-5 text-[#00FF66]" />
              <span className="text-xs font-bold uppercase tracking-widest">Nota 5/5 no Google</span>
            </div>
          </div>

          {/* Massive Button */}
          <motion.a 
            href="https://wa.me/5562992499722"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 px-12 py-6 bg-[#00FF66] text-black rounded-xl text-lg md:text-xl font-black tracking-tighter uppercase hover:shadow-[0_0_50px_rgba(0,255,102,0.4)] transition-all duration-300 flex items-center justify-center gap-4 mx-auto w-fit"
          >
            Quero ser o próximo
            <ArrowUpRight className="w-6 h-6 stroke-[3px]" />
          </motion.a>
          
          <p className="relative z-10 mt-8 text-gray-500 text-xs font-bold tracking-widest uppercase">
            Seja o próximo nome nessa lista.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
