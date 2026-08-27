import React from 'react';
import { Chapter } from '../types';
import { 
  Play, 
  BookOpen, 
  Calculator, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  User,
  CheckSquare
} from 'lucide-react';

interface HeroCoverProps {
  onStartReading: () => void;
  onSelectChapter: (id: number) => void;
  onOpenCalculator: () => void;
  onViewAuthor: () => void;
  onOpenIndex: () => void;
  completedIds: number[];
  chapters: Chapter[];
}

export const HeroCover: React.FC<HeroCoverProps> = ({
  onStartReading,
  onSelectChapter,
  onOpenCalculator,
  onViewAuthor,
  onOpenIndex,
  completedIds,
  chapters
}) => {
  const whatsappUrl = "https://wa.me/5541998009320?text=Ol%C3%A1%20Samuel,%20estou%20no%20e-book%20Alavancagem%20Vision%C3%A1ria%20e%20gostaria%20de%20uma%20consultoria%20estrat%C3%A9gica%20de%20cr%C3%A9dito.";

  return (
    <div className="relative min-h-screen w-full bg-[#050811] text-[#F0F2F5] flex flex-col justify-between overflow-x-hidden selection:bg-[#FF007F] selection:text-white">
      
      {/* Background Synthwave Subtle Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 z-0" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 127, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 0, 127, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Atmospheric Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#FF007F]/20 via-[#FF6347]/10 to-transparent blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#FF007F]/10 blur-[160px] pointer-events-none z-0" />

      {/* Main Full-Page Cover Hero Section */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-6 sm:py-10 max-w-7xl mx-auto w-full">
        
        {/* Full Page Book Cover Image Container */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14 my-auto">
          
          {/* E-book Cover Image Display - Occupying prominent full page viewport */}
          <div className="relative group max-w-sm sm:max-w-md lg:max-w-lg w-full flex-shrink-0 flex justify-center">
            {/* Glowing neon backdrop behind cover */}
            <div className="absolute -inset-2 bg-gradient-to-r from-[#FF007F] via-[#FF6347] to-[#D4A373] rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition duration-700 animate-pulse pointer-events-none" />
            
            {/* Cover Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 bg-[#070B19] flex flex-col items-center justify-center">
              <img
                src="https://res.cloudinary.com/vje6jqtb/image/upload/v1787789494/WhatsApp_Image_2026-08-26_at_21.05.31.jpg"
                alt="Capa Oficial do E-book Alavancagem Visionária por Samuel Shepard Fragoso"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[75vh] sm:max-h-[80vh] object-contain rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
              />

              {/* Instant Action Bar inside the Cover Image Card footer */}
              <div className="w-full bg-gradient-to-t from-[#050811] via-[#050811]/95 to-transparent p-4 pt-6 -mt-12 relative z-10 flex items-center justify-between gap-2 border-t border-white/10">
                <button
                  onClick={onStartReading}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-[#FF007F] to-[#FF6347] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-lg shadow-[#FF007F]/30 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Abrir E-book (Capítulo 01)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Info & Action Center Side Panel */}
          <div className="w-full max-w-xl flex flex-col justify-center space-y-5">
            
            {/* Badge */}
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-[#FF007F]/15 border border-[#FF007F]/40 text-[#FF007F] text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Obra Completa — 34 Capítulos
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                BACEN 100%
              </span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight font-display">
                ALAVANCAGEM <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] via-[#FF6347] to-[#E0C9A6] font-title-accent">
                  VISIONÁRIA
                </span>
              </h1>
              <p className="text-sm sm:text-base text-white/70 mt-2 leading-relaxed">
                O Guia Definitivo do Consórcio como Ferramenta de Lucro e Liberdade Financeira por <strong className="text-white">Samuel Shepard Fragoso</strong>.
              </p>
            </div>

            {/* Direct WhatsApp Consultation Card - Highlighted Request */}
            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-[#0A0F1E] to-emerald-950/20 border-2 border-emerald-500/50 shadow-xl relative overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                    <MessageCircle className="w-4 h-4" />
                    <span>Consultoria Estratégica Direta com o Autor</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Fale com Samuel Shepard Fragoso
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Análise personalizada de cotas de consórcio, estratégias de lance embutido e venda com ágio.
                  </p>
                  <div className="pt-2 font-mono text-sm font-bold text-emerald-400">
                    WhatsApp: (41) 99800-9320
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-[#050811] font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all shrink-0 hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4 fill-[#050811]" />
                  <span>Chamar Agora</span>
                </a>
              </div>
            </div>

            {/* Action Grid Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={onOpenIndex}
                className="p-3.5 rounded-lg bg-white/5 border border-white/15 hover:border-[#FF007F] hover:bg-[#FF007F]/10 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer group"
              >
                <BookOpen className="w-4 h-4 text-[#FF007F]" />
                <span>Ver Todos os 34 Capítulos</span>
              </button>

              <button
                onClick={onOpenCalculator}
                className="p-3.5 rounded-lg bg-white/5 border border-white/15 hover:border-[#FF6347] hover:bg-[#FF6347]/10 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer group"
              >
                <Calculator className="w-4 h-4 text-[#FF6347]" />
                <span>Calculadora de Ágio &amp; ROI</span>
              </button>
            </div>

            {/* Author Quick Bio Quote */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
              <div className="flex items-center space-x-3 cursor-pointer group" onClick={onViewAuthor}>
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#FF007F] to-[#FF6347] p-[1.5px] shadow-md flex items-center justify-center overflow-hidden">
                  <img
                    src="https://res.cloudinary.com/vje6jqtb/image/upload/v1787790299/WhatsApp_Image_2026-08-26_at_9.24.17_PM.jpg"
                    alt="Samuel Shepard Fragoso"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                </div>
                <div>
                  <span className="font-bold text-white block group-hover:text-[#FF007F] transition-colors">Samuel Shepard Fragoso</span>
                  <span className="text-[11px] text-[#E0C9A6]">4+ Anos em Alavancagem Patrimonial</span>
                </div>
              </div>

              <button
                onClick={onViewAuthor}
                className="text-[#FF007F] hover:underline text-xs font-mono font-bold flex items-center gap-1"
              >
                <span>Sobre o Autor</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Minimal Footer with Direct Contact */}
      <footer className="relative z-10 py-4 px-4 border-t border-white/10 bg-[#050811]/90 backdrop-blur-md text-center text-xs text-white/50 flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto w-full gap-2 font-mono">
        <div>
          © Alavancagem Visionária — Samuel Shepard Fragoso. Todos os direitos reservados.
        </div>
        <div className="flex items-center space-x-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-bold"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp: (41) 99800-9320</span>
          </a>
        </div>
      </footer>

    </div>
  );
};
