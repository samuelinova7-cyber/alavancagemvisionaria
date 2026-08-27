import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Scale, Sparkles, ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';

export const FinancialCalculator: React.FC = () => {
  // Preset types
  const [creditAmount, setCreditAmount] = useState<number>(200000);
  const [monthsPaid, setMonthsPaid] = useState<number>(6);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(1300);
  const [ownCashBid, setOwnCashBid] = useState<number>(25000);
  const [embeddedBidPercent, setEmbeddedBidPercent] = useState<number>(30); // 30%
  const [agioRatePercent, setAgioRatePercent] = useState<number>(20); // 20% sobre o crédito

  // Presets
  const applyPreset = (credit: number, months: number, installment: number, cashBid: number, agio: number) => {
    setCreditAmount(credit);
    setMonthsPaid(months);
    setMonthlyPayment(installment);
    setOwnCashBid(cashBid);
    setAgioRatePercent(agio);
  };

  // Calculations
  const totalInstallmentsPaid = monthsPaid * monthlyPayment;
  const embeddedBidValue = (creditAmount * embeddedBidPercent) / 100;
  const totalCashInvested = totalInstallmentsPaid + ownCashBid;
  
  // Market Ágio is calculated as: Gross Agio + reimbursement of cash paid
  const calculatedAgio = (creditAmount * agioRatePercent) / 100;
  const totalSalePrice = totalCashInvested + calculatedAgio;
  const netProfit = calculatedAgio; // Profit is the net premium over the invested cash
  const roiPercent = totalCashInvested > 0 ? (netProfit / totalCashInvested) * 100 : 0;
  
  // Net credit available for buying property/vehicle if keeping the quota
  const netCreditForUse = creditAmount - embeddedBidValue;

  // Comparison vs Traditional Financing
  // Traditional bank financing for 30 years (360 months) with 10% p.a. + TR typically costs 2.4x the credit value
  const estimatedBankFinancingCost = creditAmount * 2.35;
  const estimatedConsortiumTotalCost = creditAmount * 1.18; // 18% total admin fee
  const totalFinancingSavings = estimatedBankFinancingCost - estimatedConsortiumTotalCost;

  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#050811] text-[#F0F2F5] py-8 sm:py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Header */}
        <div className="mb-8 border-b border-white/10 pb-6">
          <div className="flex items-center space-x-2 text-[#FF6347] text-xs font-bold uppercase tracking-widest mb-1 font-mono">
            <Calculator className="w-4 h-4" />
            <span>Simulador Financeiro Oficial</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Calculadora de Ágio, ROI &amp; Alavancagem
          </h1>
          <p className="text-white/60 text-sm sm:text-base mt-1 max-w-3xl">
            Simule o lucro real na venda de cartas contempladas, compare a economia contra o financiamento bancário e teste ofertas com lance embutido.
          </p>

          {/* Quick Presets */}
          <div className="mt-6 flex flex-wrap gap-2 items-center">
            <span className="text-xs text-white/50 font-mono uppercase mr-2">Cenários Rápidos:</span>
            <button
              onClick={() => applyPreset(200000, 6, 1288, 30000, 19)}
              className="px-3 py-1.5 rounded text-xs bg-white/5 border border-white/10 hover:border-[#FF007F] hover:text-[#FF007F] transition-all font-mono"
            >
              Imóvel R$ 200k (Cap. 11)
            </button>
            <button
              onClick={() => applyPreset(500000, 10, 3200, 60000, 20)}
              className="px-3 py-1.5 rounded text-xs bg-white/5 border border-white/10 hover:border-[#FF007F] hover:text-[#FF007F] transition-all font-mono"
            >
              Imóvel Alto Padrão R$ 500k
            </button>
            <button
              onClick={() => applyPreset(80000, 4, 1100, 12000, 18)}
              className="px-3 py-1.5 rounded text-xs bg-white/5 border border-white/10 hover:border-[#FF6347] hover:text-[#FF6347] transition-all font-mono"
            >
              Automóvel R$ 80k
            </button>
            <button
              onClick={() => applyPreset(450000, 8, 4800, 70000, 22)}
              className="px-3 py-1.5 rounded text-xs bg-white/5 border border-white/10 hover:border-[#E0C9A6] hover:text-[#E0C9A6] transition-all font-mono"
            >
              Caminhão Pesado R$ 450k
            </button>
          </div>
        </div>

        {/* 2-Column Grid: Inputs on Left, Visual Results on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls / Inputs */}
          <div className="lg:col-span-6 bg-gradient-to-b from-[#0A0F1E] to-[#050811] border border-white/10 rounded-lg p-6 sm:p-8 space-y-6 shadow-xl">
            <h2 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-3 font-display">
              <Sparkles className="w-4 h-4 text-[#FF007F]" />
              Parâmetros da Operação
            </h2>

            {/* Credit Amount */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-white/80">
                  Valor da Carta de Crédito
                </label>
                <span className="text-sm font-bold font-mono text-[#FF007F]">
                  {creditAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <input
                type="range"
                min={30000}
                max={1500000}
                step={10000}
                value={creditAmount}
                onChange={(e) => setCreditAmount(Number(e.target.value))}
                className="w-full accent-[#FF007F] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono mt-1">
                <span>R$ 30 mil</span>
                <span>R$ 750 mil</span>
                <span>R$ 1,5 milhão</span>
              </div>
            </div>

            {/* Months Paid until Contemplation */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-white/80">
                  Meses Pagos até a Contemplação
                </label>
                <span className="text-sm font-bold font-mono text-[#FF6347]">
                  {monthsPaid} {monthsPaid === 1 ? 'mês' : 'meses'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={36}
                step={1}
                value={monthsPaid}
                onChange={(e) => setMonthsPaid(Number(e.target.value))}
                className="w-full accent-[#FF6347] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40 font-mono mt-1">
                <span>1 mês (sorteio inicial)</span>
                <span>18 meses</span>
                <span>36 meses</span>
              </div>
            </div>

            {/* Monthly Installment */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-white/80">
                  Valor da Parcela Mensal
                </label>
                <span className="text-sm font-bold font-mono text-[#E0C9A6]">
                  {monthlyPayment.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={15000}
                step={50}
                value={monthlyPayment}
                onChange={(e) => setMonthlyPayment(Number(e.target.value))}
                className="w-full accent-[#E0C9A6] cursor-pointer"
              />
            </div>

            {/* Own Cash Bid */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-white/80">
                  Lance do Próprio Bolso (Recurso Próprio)
                </label>
                <span className="text-sm font-bold font-mono text-emerald-400">
                  {ownCashBid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={creditAmount * 0.5}
                step={5000}
                value={ownCashBid}
                onChange={(e) => setOwnCashBid(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
              <p className="text-[11px] text-white/40 mt-1">
                * Se for contemplado por sorteio puro, deixe o lance próprio em R$ 0.
              </p>
            </div>

            {/* Embedded Bid & Expected Agio Rate */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-white/80 block mb-1">
                  Lance Embutido ({embeddedBidPercent}%)
                </label>
                <select
                  value={embeddedBidPercent}
                  onChange={(e) => setEmbeddedBidPercent(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded p-2 text-xs font-mono text-white focus:border-[#FF007F]"
                >
                  <option value={0}>0% (Sem embutido)</option>
                  <option value={15}>15% da Carta</option>
                  <option value={20}>20% da Carta</option>
                  <option value={25}>25% da Carta</option>
                  <option value={30}>30% da Carta (Padrão)</option>
                  <option value={40}>40% da Carta</option>
                  <option value={50}>50% da Carta</option>
                </select>
                <span className="text-[10px] text-white/40 block mt-1 font-mono">
                  = {embeddedBidValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-white/80 block mb-1">
                  Ágio de Mercado Cobrado ({agioRatePercent}%)
                </label>
                <select
                  value={agioRatePercent}
                  onChange={(e) => setAgioRatePercent(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded p-2 text-xs font-mono text-white focus:border-[#FF007F]"
                >
                  <option value={10}>10% (Venda Ultrarrápida)</option>
                  <option value={15}>15% (Média Mercado Autos)</option>
                  <option value={20}>20% (Média Mercado Imóveis)</option>
                  <option value={25}>25% (Alta Procura / Parcela Baixa)</option>
                  <option value={30}>30% (Ágio Máximo)</option>
                </select>
                <span className="text-[10px] text-white/40 block mt-1 font-mono">
                  = {calculatedAgio.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            </div>
          </div>

          {/* Output Results Panel */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Primary Profit & ROI Box */}
            <div className="bg-gradient-to-br from-[#0A0F1E] via-[#050811] to-[#0A0F1E] border-2 border-[#FF007F]/60 rounded-lg p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF007F] blur-[120px] opacity-20 pointer-events-none" />
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF6347]">
                    Resultado da Operação
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    Lucro Líquido Real
                  </h3>
                </div>
                <div className="p-2.5 rounded bg-[#FF007F]/20 border border-[#FF007F]/50 text-[#FF007F]">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>

              {/* Big Metrics Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded bg-white/5 border border-white/10">
                  <span className="text-[11px] uppercase tracking-wider text-white/50 block mb-1">
                    Lucro no Ágio
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400">
                    +{netProfit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>

                <div className="p-4 rounded bg-[#FF007F]/10 border border-[#FF007F]/40">
                  <span className="text-[11px] uppercase tracking-wider text-[#FF007F] block mb-1 font-bold">
                    ROI s/ Capital Investido
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
                    {roiPercent.toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* Financial Breakdown Table */}
              <div className="space-y-2.5 text-xs font-mono pt-4 border-t border-white/10">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/60">Total Pago em Parcelas ({monthsPaid}x):</span>
                  <span className="text-white font-bold">
                    {totalInstallmentsPaid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/60">Lance do Bolso Ofertado:</span>
                  <span className="text-white font-bold">
                    {ownCashBid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-[#E0C9A6] font-bold">Total Desembolsado pelo Investidor:</span>
                  <span className="text-[#E0C9A6] font-bold">
                    {totalCashInvested.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/60">Lance Embutido Deduzido da Carta:</span>
                  <span className="text-white">
                    {embeddedBidValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="flex justify-between py-1 bg-white/5 px-2 rounded">
                  <span className="text-[#FF007F] font-bold">Valor Total de Venda da Cota (Entrada):</span>
                  <span className="text-[#FF007F] font-extrabold">
                    {totalSalePrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Consortium vs Bank Financing Economy Box */}
            <div className="bg-[#0A0F1E] border border-white/10 rounded-lg p-6 space-y-4">
              <div className="flex items-center space-x-2 text-[#E0C9A6] text-xs font-bold uppercase tracking-wider font-mono">
                <Scale className="w-4 h-4" />
                <span>Consórcio vs Financiamento Bancário</span>
              </div>
              <p className="text-xs text-white/70">
                Se você optar por retirar o bem ({creditAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}) em vez de vender a carta:
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded">
                  <span className="text-[10px] text-red-400 block uppercase">Financiamento 30 anos</span>
                  <span className="text-sm font-bold text-white">
                    ~{estimatedBankFinancingCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded">
                  <span className="text-[10px] text-emerald-400 block uppercase">Consórcio Visionário</span>
                  <span className="text-sm font-bold text-white">
                    ~{estimatedConsortiumTotalCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-gradient-to-r from-emerald-500/20 to-transparent border-l-4 border-emerald-400 rounded-r text-xs">
                <span className="font-bold text-emerald-400 font-mono">
                  Economia Real Gerada: {totalFinancingSavings.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
                <p className="text-white/60 text-[11px] mt-0.5">
                  Valor economizado suficiente para adquirir um segundo imóvel à vista no futuro.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
