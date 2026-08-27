import React from 'react';
import { authorData } from '../data/authorData';
import { User, Sparkles, MessageCircle, Mail, ExternalLink, ShieldCheck, TrendingUp, Award, Building, BookOpen } from 'lucide-react';

interface AuthorViewProps {
  onStartReading: () => void;
}

export const AuthorView: React.FC<AuthorViewProps> = ({ onStartReading }) => {
  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#050811] text-[#F0F2F5] py-8 sm:py-12 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Author Header Card */}
        <div className="bg-gradient-to-b from-[#0A0F1E] to-[#050811] border border-white/10 rounded-lg p-6 sm:p-10 shadow-2xl relative overflow-hidden mb-10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF007F] blur-[150px] opacity-15 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FF6347] blur-[130px] opacity-15 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
            
            {/* Avatar Badge */}
            <div className="relative shrink-0">
              <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-2xl bg-gradient-to-br from-[#FF007F] via-[#FF6347] to-[#D4A373] p-[3px] shadow-2xl shadow-[#FF007F]/25">
                <div className="w-full h-full bg-[#070B19] rounded-2xl overflow-hidden flex items-center justify-center">
                  {authorData.avatarUrl ? (
                    <img
                      src={authorData.avatarUrl}
                      alt={authorData.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-2">
                      <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-[#EBD5BE] to-[#D4A373] font-title-accent">
                        SSF
                      </span>
                      <span className="text-[9px] uppercase tracking-widest text-[#FF6347] font-mono mt-1">
                        Estrategista
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-md bg-emerald-500 text-[#050811] text-[10px] font-mono font-extrabold flex items-center gap-1 shadow-lg">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>4+ Anos Exp.</span>
              </div>
            </div>

            {/* Author Info */}
            <div className="flex-1 text-center md:text-left space-y-3">
              <div className="flex items-center justify-center md:justify-start space-x-2 text-[#FF6347] text-xs font-bold uppercase tracking-widest font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Criador do Método Alavancagem Visionária</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display">
                {authorData.name}
              </h1>

              <p className="text-sm sm:text-base text-[#E0C9A6] font-medium max-w-2xl">
                {authorData.subtitle}
              </p>

              {/* Quote Block */}
              <div className="mt-4 p-4 rounded bg-white/5 border-l-4 border-[#FF007F] text-xs sm:text-sm italic text-white/90 leading-relaxed font-serif">
                "{authorData.quote}"
              </div>
            </div>
          </div>
        </div>

        {/* Bio Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          
          <div className="lg:col-span-8 bg-[#0A0F1E]/80 border border-white/10 rounded-lg p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-3 font-display">
              <User className="w-5 h-5 text-[#FF007F]" />
              Trajetória &amp; Missão
            </h2>

            {authorData.bio.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {p}
              </p>
            ))}

            <div className="mt-6 pt-4 border-t border-white/10">
              <h3 className="text-xs uppercase font-mono text-[#E0C9A6] font-bold mb-1">
                A Metodologia Alavancagem Visionária
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {authorData.methodology}
              </p>
            </div>
          </div>

          {/* Quick Action & Contact Card */}
          <div className="lg:col-span-4 bg-gradient-to-b from-[#0A0F1E] to-[#050811] border border-white/10 rounded-lg p-6 space-y-6 flex flex-col justify-between shadow-xl">
            <div>
              <h3 className="text-base font-bold text-white uppercase tracking-wider mb-2 font-display">
                Atendimento Estratégico
              </h3>
              <p className="text-xs text-white/60 leading-relaxed">
                {authorData.contactChannels.consultingNote}
              </p>

              <div className="space-y-3 mt-6">
                <a
                  href={authorData.contactChannels.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded bg-emerald-500 hover:bg-emerald-400 text-[#050811] text-xs font-extrabold flex items-center justify-between transition-all shadow-lg shadow-emerald-500/20 group"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 fill-[#050811]" />
                    <span>WhatsApp: (41) 99800-9320</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`mailto:${authorData.contactChannels.email}?subject=Consultoria%20Alavancagem%20Visionaria`}
                  className="w-full py-3 px-4 rounded bg-white/5 border border-white/10 hover:border-[#FF007F] text-white text-xs font-mono flex items-center justify-between transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#FF007F]" />
                    <span>{authorData.contactChannels.email}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-white/40 group-hover:text-white" />
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button
                onClick={onStartReading}
                className="w-full py-3.5 bg-gradient-to-r from-[#FF007F] to-[#FF6347] text-white font-bold text-xs uppercase tracking-widest rounded hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-[#FF007F]/20 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Iniciar Leitura do E-book</span>
              </button>
            </div>
          </div>
        </div>

        {/* The 4 Strategic Pillars */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2 font-display">
            <Award className="w-5 h-5 text-[#FF6347]" />
            Os 4 Pilares da Alavancagem Patrimonial
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {authorData.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-5 rounded-lg bg-white/5 border border-white/10 hover:border-[#FF007F]/40 transition-colors"
              >
                <div className="flex items-center space-x-2 text-[#FF6347] font-mono text-xs font-bold mb-2">
                  <span>Pilar 0{idx + 1}</span>
                </div>
                <h3 className="text-base font-bold text-white mb-1.5 font-display">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
