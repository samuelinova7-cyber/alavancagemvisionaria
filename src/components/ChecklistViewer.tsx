import React, { useState, useEffect } from 'react';
import { CheckSquare, CheckCircle2, Circle, Sparkles, RefreshCw, Download, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChecklistStep {
  id: string;
  number: number;
  title: string;
  description: string;
  critical: boolean;
}

const defaultChecklistSteps: ChecklistStep[] = [
  {
    id: 'step-1',
    number: 1,
    title: 'Autorização e Fiscalização pelo Banco Central (BACEN)',
    description: 'Certifique-se de que a administradora possui licença ativa e regular no portal oficial do BACEN (Lei 11.795/2008).',
    critical: true,
  },
  {
    id: 'step-2',
    number: 2,
    title: 'Histórico de Assembleias de no Mínimo 12 Meses',
    description: 'Analise o espelho dos últimos 12 meses para avaliar a consistência de contemplações e médias de lances vencedores.',
    critical: true,
  },
  {
    id: 'step-3',
    number: 3,
    title: 'Previsão Contratual de Lance Embutido (30% a 50%)',
    description: 'Confirme se o regulamento permite abater parte da própria carta de crédito para pagamento do lance.',
    critical: false,
  },
  {
    id: 'step-4',
    number: 4,
    title: 'Opção de Redução de Parcela pós-Lance',
    description: 'Verifique se após ser contemplado por lance você pode abater o valor na prestação mensal, mantendo o prazo.',
    critical: false,
  },
  {
    id: 'step-5',
    number: 5,
    title: 'Saúde e Superávit do Fundo de Reserva',
    description: 'Grupos com baixa inadimplência e fundo de reserva saudável garantem estabilidade nas entregas de bens.',
    critical: true,
  },
  {
    id: 'step-6',
    number: 6,
    title: 'Comprometimento de Renda Seguro (Máximo 15% a 20%)',
    description: 'O valor da parcela deve caber confortavelmente no fluxo de caixa sem sacrificar sua reserva de emergência.',
    critical: true,
  },
  {
    id: 'step-7',
    number: 7,
    title: 'Reserva de Lance Aplicada em Renda Fixa (100% CDI)',
    description: 'O capital reservado para lance livre deve render juros diários até o momento exato da oferta na assembleia.',
    critical: false,
  },
  {
    id: 'step-8',
    number: 8,
    title: 'Clareza nos Índices de Correção Anual (INCC / IPCA / FIPE)',
    description: 'Entenda em qual mês ocorre o aniversário da cota e como o reajuste preserva o poder de compra da carta.',
    critical: false,
  },
  {
    id: 'step-9',
    number: 9,
    title: 'Mapeamento de Canais de Saída / Venda da Carta',
    description: 'Tenha contato prévio com corretores parceiros, marketplaces ou clientes diretos prontos para absorver o ágio.',
    critical: true,
  },
  {
    id: 'step-10',
    number: 10,
    title: 'Definição do Objetivo Estratégico (Giro vs Patrimônio)',
    description: 'Defina se o objetivo da cota é ganho de capital imediato na venda ou geração perpétua de renda de aluguel.',
    critical: true,
  },
];

export const ChecklistViewer: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('visionaria_checklist_state');
    return saved ? JSON.parse(saved) : ['step-1', 'step-6'];
  });

  useEffect(() => {
    localStorage.setItem('visionaria_checklist_state', JSON.stringify(checkedIds));
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter((item) => item !== id));
    } else {
      const next = [...checkedIds, id];
      setCheckedIds(next);
      if (next.length === defaultChecklistSteps.length) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#FF007F', '#FF6347', '#D4A373', '#10B981'],
        });
      }
    }
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const progressPercent = Math.round((checkedIds.length / defaultChecklistSteps.length) * 100);

  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#050811] text-[#F0F2F5] py-8 sm:py-12 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Title Header */}
        <div className="mb-8 border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#FF6347] text-xs font-bold uppercase tracking-widest mb-1 font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>Capítulo 20 Aplicado</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              Checklist do Investidor Preparado
            </h1>
            <p className="text-white/60 text-sm sm:text-base mt-1">
              Os 10 mandamentos de controle para validar qualquer cota de consórcio antes da assinatura.
            </p>
          </div>

          <button
            onClick={resetChecklist}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-white/10 text-xs text-white/50 hover:text-white hover:border-white/30 transition-colors self-start sm:self-auto font-mono"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Resetar</span>
          </button>
        </div>

        {/* Progress Bar Card */}
        <div className="mb-8 p-6 rounded-lg bg-gradient-to-r from-[#0A0F1E] via-[#050811] to-[#0A0F1E] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="w-full sm:w-2/3">
            <div className="flex justify-between items-center mb-2 font-mono">
              <span className="text-xs uppercase text-white/70">Nível de Prontidão da Operação</span>
              <span className="text-sm font-bold text-[#FF007F]">{progressPercent}% Concluído</span>
            </div>
            <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF007F] via-[#FF6347] to-emerald-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-white/40 mt-2 font-mono">
              {checkedIds.length} de {defaultChecklistSteps.length} pontos de auditoria validados.
            </p>
          </div>

          <div className="text-center sm:text-right border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-6 w-full sm:w-auto">
            <span className={`text-xs font-bold uppercase font-mono px-3 py-1 rounded ${
              progressPercent === 100
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : progressPercent >= 70
                ? 'bg-[#FF6347]/20 text-[#FF6347] border border-[#FF6347]/40'
                : 'bg-white/5 text-white/60 border border-white/10'
            }`}>
              {progressPercent === 100 ? '✓ 100% Blindado' : progressPercent >= 70 ? 'Pronto p/ Avançar' : 'Em Análise'}
            </span>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-3">
          {defaultChecklistSteps.map((step) => {
            const isChecked = checkedIds.includes(step.id);

            return (
              <div
                key={step.id}
                onClick={() => toggleCheck(step.id)}
                className={`p-4 sm:p-5 rounded-lg border transition-all cursor-pointer flex items-start space-x-4 ${
                  isChecked
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-white'
                    : 'bg-gradient-to-b from-[#0A0F1E] to-[#050811] border-white/10 hover:border-[#FF007F]/40'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isChecked ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <Circle className="w-5 h-5 text-white/30 group-hover:text-[#FF007F]" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-mono text-xs text-[#FF6347] font-bold">
                      #{step.number < 10 ? `0${step.number}` : step.number}
                    </span>
                    <h3 className={`text-sm sm:text-base font-bold font-display ${isChecked ? 'text-emerald-300' : 'text-white'}`}>
                      {step.title}
                    </h3>
                    {step.critical && (
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 bg-red-500/20 text-red-300 border border-red-500/30 rounded">
                        Crítico
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
