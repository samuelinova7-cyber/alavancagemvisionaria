import { Chapter } from '../types';

export const allChapters: Chapter[] = [
  {
    id: 1,
    numberFormatted: 'CAPÍTULO 01',
    title: 'O Que é a Alavancagem Visionária',
    category: 'fundamentos',
    readTimeMinutes: 5,
    teaser: 'Descubra a filosofia que transforma o consórcio de uma simples compra programada em uma alavanca multiplicadora de capital sem juros bancários.',
    quote: {
      text: 'A alavancagem não é sobre correr riscos desnecessários, mas sim sobre usar o poder do crédito estruturado para multiplicar o retorno sobre o seu capital próprio.',
      author: 'Samuel Shepard Fragoso'
    },
    sections: [
      {
        subtitle: 'A Virada de Chave Financeira',
        paragraphs: [
          'A maioria das pessoas foi ensinada a ver o consórcio como uma alternativa lenta para comprar uma casa ou um carro quando não se tem dinheiro à vista. Essa é a visão tradicional e limitada.',
          'A Alavancagem Visionária é a mudança de paradigma: entender que o consórcio é, na verdade, um dos instrumentos de engenharia financeira mais poderosos do mercado brasileiro. Você não utiliza o consórcio para consumir passivos, mas para criar alavancas de capital.'
        ],
        callout: {
          type: 'visionario',
          title: 'Princípio da Alavancagem Visionária',
          content: 'No financiamento tradicional, você paga juros sobre juros para enriquecer o banco. Na Alavancagem Visionária, você utiliza a força coletiva do grupo e a taxa de administração fixa para captar recursos a um custo irrisório e gerar lucros de dois a três dígitos na contemplação.',
          highlightText: 'Custo de capital baixo + Lucro na valorização/ágio = Multiplicação Exponencial'
        }
      },
      {
        subtitle: 'Os Três Pilares da Estratégia',
        paragraphs: [
          'Para operar com maestria sob o método Alavancagem Visionária, o investidor precisa dominar três pilares fundamentais:',
          '1. Assimetria de Risco Positiva: O valor desembolsado nas parcelas iniciais é infinitamente menor do que o potencial de valorização e ágio gerado pela carta contemplada.',
          '2. Proteção Inflacionária: A carta de crédito é reajustada anualmente (pelo INCC ou IPCA), garantindo que seu poder de compra seja preservado e até aumentado.',
          '3. Liquidez Estratégica: A possibilidade de monetizar a cota imediatamente após a contemplação via venda com ágio ou transformação em ativo gerador de renda passiva.'
        ],
        bullets: [
          'Não dependa de sorte: use matemática de lances e histórico de grupos.',
          'Foco no ROI sobre o capital desembolsado, não no valor total da cota.',
          'Planejamento de médio e longo prazo com reinvestimento dos lucros.'
        ]
      }
    ],
    keyTakeaways: [
      'O consórcio deixa de ser poupança forçada e vira máquina de multiplicação de capital.',
      'A ausência de juros compostos cria uma assimetria financeira a favor do investidor.',
      'O método visa a liberdade financeira através de crédito inteligente e estruturado.'
    ],
    actionStep: 'Defina seu objetivo primário: você busca ganho de capital imediato (venda de carta com ágio) ou acúmulo de patrimônio gerador de renda (imóveis/frotas)?'
  },
  {
    id: 2,
    numberFormatted: 'CAPÍTULO 02',
    title: 'Por Que o Consórcio é uma Ferramenta de Riqueza',
    category: 'fundamentos',
    readTimeMinutes: 6,
    teaser: 'A comparação matemática definitiva entre financiamento bancário, investimentos em renda fixa e a alavancagem com cotas de consórcio.',
    sections: [
      {
        subtitle: 'O Custo do Dinheiro no Tempo',
        paragraphs: [
          'No Brasil, a taxa Selic e os spreads bancários tornam qualquer financiamento imobiliário ou veicular uma armadilha que consome até 3 vezes o valor do bem ao longo de 30 anos.',
          'Quando você financia R$ 500.000,00, você devolve ao banco cerca de R$ 1.300.000,00 a R$ 1.600.000,00. No consórcio, a taxa de administração total gira em torno de 15% a 20% diluída em todo o período (muitas vezes menos de 1,2% a 1,5% ao ano).'
        ],
        table: {
          headers: ['Modalidade', 'Custo Efetivo Total', 'Flexibilidade', 'Retorno s/ Capital'],
          rows: [
            ['Financiamento Bancário', '9% a 14% ao ano + TR/IPCA', 'Baixa (bem alienado)', 'Negativo (destrói riqueza)'],
            ['Renda Fixa Tradicional', '100% do CDI (~8% a 11% a.a.)', 'Alta liquidez diária', 'Linear e moderado'],
            ['Consórcio Visionário', 'Taxa Admin ~1,3% a.a.', 'Alta (venda de ágio ou bem)', 'Exponencial (30% a 100%+ ROI)']
          ],
          caption: 'Comparativo de custo de capital e eficiência financeira.'
        }
      },
      {
        subtitle: 'A Matemática do Retorno Exponencial',
        paragraphs: [
          'Imagine desembolsar R$ 15.000 em parcelas de uma cota de R$ 200.000 e ser contemplado no 6º mês. Ao vender essa carta contemplada no mercado secundário por um ágio de R$ 40.000 a R$ 50.000, seu lucro líquido ultrapassa 150% sobre o capital investido em menos de um ano.',
          'Nenhum produto bancário convencional oferece esse nível de retorno com garantia real e regulação do Banco Central do Brasil.'
        ],
        callout: {
          type: 'estudo-caso',
          title: 'Regulação Sólida pelo Banco Central',
          content: 'O sistema de consórcios no Brasil é regulamentado pela Lei nº 11.795/2008 e fiscalizado rigorosamente pelo Banco Central do Brasil (BACEN), tornando a operação 100% segura juridicamente.',
          highlightText: 'Segurança regulatória + Liberdade contratual de cessão de direitos.'
        }
      }
    ],
    keyTakeaways: [
      'Financiamentos destroem patrimônio com juros compostos.',
      'O consórcio possui uma das taxas de custo efetivo mais baixas da economia.',
      'A venda da cota contemplada possibilita retornos percentuais inalcançáveis na renda fixa.'
    ],
    actionStep: 'Analise seu custo de oportunidade: quanto do seu capital atual está rendendo abaixo do potencial do crédito alavancado?'
  },
  {
    id: 3,
    numberFormatted: 'CAPÍTULO 03',
    title: 'Como Funciona o Consórcio',
    category: 'fundamentos',
    readTimeMinutes: 5,
    teaser: 'O mecanismo interno dos grupos: fundo comum, fundo de reserva, taxa de administração e assembleias mensais desmistificados.',
    sections: [
      {
        subtitle: 'A Estrutura de um Grupo de Consórcio',
        paragraphs: [
          'Um consórcio é a união de pessoas físicas ou jurídicas em um grupo fechado, promovido por uma administradora autorizada pelo BACEN, com a finalidade de propiciar a seus participantes a aquisição de bens ou serviços por meio de autofinanciamento.',
          'Todo mês, as contribuições de todos os consorciados formam o Fundo Comum. É desse fundo que saem os recursos para contemplar um ou mais participantes por sorteio e por lances.'
        ],
        bullets: [
          'Fundo Comum: O coração do grupo, usado exclusivamente para pagar as cartas de crédito.',
          'Taxa de Administração: A remuneração da administradora pela gestão do grupo.',
          'Fundo de Reserva: Um colchão financeiro para cobrir eventuais inadimplências e proteger a saúde do grupo (frequentemente devolvido no encerramento).',
          'Seguro Prestamista (Opcional/Obrigatório dependendo do contrato): Garante a quitação da cota em caso de imprevistos graves.'
        ]
      },
      {
        subtitle: 'As Formas de Contemplação',
        paragraphs: [
          'Existem duas portas de entrada para o crédito:',
          '1. Sorteio: Todos os participantes com as parcelas em dia concorrem igualmente com base na extração da Loteria Federal.',
          '2. Lance: Uma oferta antecipada de parcelas que o consorciado propõe à administradora para antecipar a contemplação.'
        ]
      }
    ],
    keyTakeaways: [
      'O consórcio é uma poupança mútua gerida por administradoras fiscalizadas pelo BACEN.',
      'O Fundo Comum arrecada e distribui as cartas em assembleias mensais transparentes.',
      'Sorteio e lance são os dois mecanismos oficiais e legais de acesso ao crédito.'
    ],
    actionStep: 'Verifique se a administradora escolhida possui autorização ativa no site do Banco Central do Brasil antes de assinar qualquer contrato.'
  },
  {
    id: 4,
    numberFormatted: 'CAPÍTULO 04',
    title: 'Passo a Passo do Lucro',
    category: 'estrategia',
    readTimeMinutes: 7,
    teaser: 'O mapa estratégico em 5 etapas para selecionar a cota, planejar a contemplação, capturar o ágio e reinvestir os lucros com segurança.',
    quote: {
      text: 'O lucro no consórcio não acontece por acaso; ele é desenhado antes mesmo do pagamento da primeira parcela.',
      author: 'Samuel Shepard Fragoso'
    },
    sections: [
      {
        subtitle: 'O Ciclo de 5 Passos da Alavancagem',
        paragraphs: [
          'Para transformar consórcio em lucro recorrente, você deve seguir este fluxo validado:',
          'Passo 1: Seleção Cirúrgica do Grupo — Escolha grupos com alta saúde financeira, taxa de inadimplência controlada e média histórica de lances favorável ao seu orçamento.',
          'Passo 2: Gestão de Fluxo de Caixa — Garanta que as parcelas mensais caibam com folga no seu orçamento sem comprometer sua reserva de emergência.',
          'Passo 3: Execução Estratégica de Lances — Utilize lances livres, fixos ou lances embutidos calculados com base no calendário de assembleias.',
          'Passo 4: Monetização pós-contemplação — Decida entre a venda com ágio imediato ou a compra de ativo com yield de locação superior à parcela.',
          'Passo 5: Reinvestimento e Escalabilidade — Aplique o lucro gerado na aquisição de 2 ou mais novas cotas, acelerando o efeito bola de neve.'
        ],
        callout: {
          type: 'visionario',
          title: 'Regra de Ouro do Ágio',
          content: 'Uma carta contemplada vale mais do que o saldo já pago porque ela elimina o tempo de espera do comprador final. O comprador paga o ágio para ter acesso imediato ao crédito sem juros bancários.',
          highlightText: 'Tempo economizado = Lucro capturado.'
        }
      }
    ],
    keyTakeaways: [
      'Siga o método em 5 passos para eliminar riscos operacionais.',
      'O ágio existe porque o mercado paga pelo imediatismo da carta contemplada.',
      'Reinvestir o ágio em novas cotas cria uma máquina exponencial de patrimônio.'
    ],
    actionStep: 'Escreva seus números-chave: valor da carta pretendida, capacidade mensal de aporte e valor reservado para o lance.'
  },
  {
    id: 5,
    numberFormatted: 'CAPÍTULO 05',
    title: 'O Consórcio Como Patrimônio',
    category: 'fundamentos',
    readTimeMinutes: 5,
    teaser: 'Como utilizar o consórcio para construir patrimônio imobiliário sem descapitalizar e gerando renda passiva perpétua.',
    sections: [
      {
        subtitle: 'Construindo Imóveis com o Dinheiro do Grupo',
        paragraphs: [
          'Quando você compra um imóvel financiado, você precisa de 20% a 30% de entrada à vista e assume parcelas decrescentes ou corrigidas que consomem sua renda por décadas.',
          'Com a Alavancagem Visionária, você adquire a cota, é contemplado (via sorteio ou lance estratégico), compra o imóvel e o coloca para locação (residencial, comercial ou temporada via Airbnb).',
          'O valor do aluguel recebido paga integralmente (ou quase integralmente) a parcela mensal do consórcio. Ao final do plano, você é dono de um imóvel 100% quitado, sem ter retirado o valor total do seu bolso!'
        ],
        callout: {
          type: 'mercado-sand',
          title: 'A Fórmula do Imóvel Autoquitável',
          content: 'Aluguel Mensal ≥ Parcela do Consórcio. O inquilino compra o imóvel para você enquanto seu patrimônio líquido cresce todos os meses.',
          highlightText: 'Equity crescente + Renda passiva futura.'
        }
      }
    ],
    keyTakeaways: [
      'O consórcio permite a compra de ativos reais sem descapitalização total.',
      'O inquilino amortiza a dívida do consórcio através do aluguel mensal.',
      'O bem imóvel se valoriza ao longo do tempo enquanto a dívida residual permanece com custo baixo.'
    ],
    actionStep: 'Pesquise a taxa média de aluguel por metro quadrado na sua região para comparar com a parcela de uma carta de consórcio equivalente.'
  },
  {
    id: 6,
    numberFormatted: 'CAPÍTULO 06',
    title: 'Exemplos de Ganhos Reais',
    category: 'estrategia',
    readTimeMinutes: 6,
    teaser: 'Cenários reais documentados: de R$ 12.000 investidos a R$ 48.000 de lucro líquido na cessão de direitos.',
    sections: [
      {
        subtitle: 'Caso Real 1: Giro Rápido de Carta de R$ 300 Mil',
        paragraphs: [
          'O investidor Marcos adquiriu uma cota de imóvel de R$ 300.000 com parcela de R$ 1.800/mês.',
          'No 8º mês, ele foi contemplado por sorteio. Até aquele momento, havia desembolsado R$ 14.400 em parcelas.',
          'Com a carta contemplada na mão, anunciou a cota para um comprador que precisava reformar um imóvel comercial imediatamente e não queria pagar juros de 12% a.a. no banco.',
          'A carta foi transferida pelo valor desembolsado (R$ 14.400) + um ágio de R$ 45.000, totalizando R$ 59.400 recebidos à vista.',
          'Lucro líquido de R$ 45.000 sobre R$ 14.400 investidos em 8 meses: ROI de 312,5%!'
        ],
        table: {
          headers: ['Item', 'Valores'],
          rows: [
            ['Crédito da Carta', 'R$ 300.000,00'],
            ['Parcelas Pagas (8 meses)', 'R$ 14.400,00'],
            ['Ágio Cobrado na Venda', 'R$ 45.000,00'],
            ['Total Recebido pelo Investidor', 'R$ 59.400,00'],
            ['Lucro Líquido Real', 'R$ 45.000,00 (312,5% de ROI)']
          ]
        }
      }
    ],
    keyTakeaways: [
      'Ganhos de 3 dígitos são reais e frequentes quando a contemplação ocorre nos primeiros anos.',
      'O comprador do ágio também ganha ao economizar centenas de milhares em juros bancários.',
      'A operação é um jogo de ganha-ganha clássico no mercado imobiliário e corporativo.'
    ],
    actionStep: 'Utilize nossa calculadora integrada para simular o ágio e o retorno sobre o seu capital disponível.'
  },
  {
    id: 7,
    numberFormatted: 'CAPÍTULO 07',
    title: 'Consórcio de Imóvel',
    category: 'modalidades',
    readTimeMinutes: 6,
    teaser: 'O carro-chefe da alavancagem: compra de casas, apartamentos, terrenos, galpões comerciais e construção do zero.',
    sections: [
      {
        subtitle: 'A Versatilidade da Carta Imobiliária',
        paragraphs: [
          'A carta de consórcio imobiliário é o instrumento mais versátil do mercado financeiro. Com ela, após a contemplação, você pode:',
          '• Comprar imóveis novos ou usados, residenciais ou comerciais.',
          '• Comprar terreno urbano ou em condomínio fechado.',
          '• Construir ou reformar seu imóvel (liberação do crédito por etapas de obra).',
          '• Quitar saldo devedor de financiamento bancário caro (trocando juros altos por taxa admin).',
          '• Comprar frações imobiliárias ou múltiplos imóveis menores com uma única carta se a administradora permitir.'
        ],
        callout: {
          type: 'visionario',
          title: 'Quitação de Financiamento Ativo',
          content: 'Se você já possui um financiamento bancário no SFH ou SFI com juros pesados, você pode usar a carta de consórcio contemplada para liquidar o financiamento e reduzir drasticamente o valor das parcelas futuras!',
          highlightText: 'Troca de dívida cara por crédito estruturado barato.'
        }
      }
    ],
    keyTakeaways: [
      'A carta imobiliária não serve apenas para comprar casa pronta: serve para construir, reformar e quitar dívidas caras.',
      'O FGTS pode ser utilizado para ofertar lances, amortizar parcelas ou abater saldo em cotas de imóvel residencial.',
      'O imóvel continua sendo a maior reserva de valor contra crises macroeconômicas.'
    ],
    actionStep: 'Descubra se você possui saldo de FGTS inativo que pode ser usado como lance estratégico para acelerar sua cota imobiliária.'
  },
  {
    id: 8,
    numberFormatted: 'CAPÍTULO 08',
    title: 'Consórcio de Carro',
    category: 'modalidades',
    readTimeMinutes: 5,
    teaser: 'Como operar cartas de automóveis com alta liquidez, prazos mais curtos (36 a 80 meses) e giro rápido de capital.',
    sections: [
      {
        subtitle: 'A Dinâmica do Segmento Automotivo',
        paragraphs: [
          'O consórcio de automóveis é marcado por prazos mais curtos e parcelas mais dinâmicas. Enquanto o imóvel opera em 120 a 240 meses, o carro opera entre 36 e 80 meses.',
          'Isso significa que a velocidade de contemplação por lance tende a ser mais previsível e o mercado de compra de cartas contempladas é extremamente aquecido, especialmente para frotistas, motoristas de aplicativo e revendedoras de veículos.'
        ]
      }
    ],
    keyTakeaways: [
      'Prazos menores aceleram o encerramento do grupo e o giro do capital investido.',
      'Cartas de R$ 50 mil a R$ 120 mil têm liquidez imediata no mercado de revenda.',
      'Ótima porta de entrada para investidores iniciantes com aportes mensais menores.'
    ],
    actionStep: 'Calcule se faz mais sentido iniciar sua jornada com uma cota automotiva de menor valor para testar o método antes de ir para grandes cartas imobiliárias.'
  },
  {
    id: 9,
    numberFormatted: 'CAPÍTULO 09',
    title: 'Consórcio de Caminhão',
    category: 'modalidades',
    readTimeMinutes: 6,
    teaser: 'O mercado bilionário do agronegócio e logística: frotas pesadas, cavalos mecânicos e alta rentabilidade.',
    sections: [
      {
        subtitle: 'A Força dos Pesados no Brasil',
        paragraphs: [
          'O Brasil é um país que se move sobre rodas. O agronegócio e a cadeia logística exigem renovação constante de frotas de caminhões pesados, cavalos mecânicos, carretas e maquinário agrícola.',
          'Cartas de veículos pesados (R$ 300 mil a R$ 1.500.000) possuem uma demanda corporativa colossal. Transportadoras e frotistas compram cartas contempladas com ágio alto para não pararem suas operações esperando crédito bancário burocrático.'
        ],
        callout: {
          type: 'alerta-sunset',
          title: 'Mercado Corporativo B2B',
          content: 'No segmento de pesados, o investidor lida com clientes corporativos que tomam decisões baseadas puramente em planilhas financeiras: pagar o ágio sai mais barato do que deixar a carga parada ou financiar via BNDES/Finame.',
          highlightText: 'Tíquetes médios mais altos e negociações com CNPJ.'
        }
      }
    ],
    keyTakeaways: [
      'O mercado de pesados conecta o investidor ao agronegócio e transporte nacional.',
      'Ágios em cartas de caminhões geram volumes de lucro expressivos por operação.',
      'Possibilidade de locar o caminhão para transportadoras com contratos de longo prazo.'
    ],
    actionStep: 'Mapeie polos de transporte e agronegócio da sua região para identificar compradores em potencial de cartas pesadas.'
  },
  {
    id: 10,
    numberFormatted: 'CAPÍTULO 10',
    title: 'Como Multiplicar Seus Lucros',
    category: 'estrategia',
    readTimeMinutes: 6,
    teaser: 'O efeito composto da multiplicação de cotas: como transformar 1 cota contemplada em 3 novas cotas sem tirar dinheiro novo do bolso.',
    sections: [
      {
        subtitle: 'A Escada da Alavancagem Visionária',
        paragraphs: [
          'O maior erro do investidor amador é gastar o lucro do primeiro ágio com consumo supérfluo.',
          'O investidor visionário pega o lucro líquido obtido na venda da primeira carta e o divide para sustentar as parcelas e lances de múltiplas novas cotas. Esse é o verdadeiro motor de riqueza exponencial.'
        ]
      }
    ],
    keyTakeaways: [
      'Gire o capital sempre: não pare na primeira contemplação.',
      'Use o lucro gerado para financiar uma cesta diversificada de cotas.',
      'Acelere o tempo até sua independência financeira através de ciclos de 2 a 3 anos.'
    ],
    actionStep: 'Desenhe sua meta patrimonial para os próximos 3 anos baseada em 3 ciclos de contemplação e venda.'
  },
  {
    id: 11,
    numberFormatted: 'CAPÍTULO 11',
    title: 'Estudo de Caso: Imóvel de R$ 200 Mil',
    category: 'modalidades',
    readTimeMinutes: 7,
    teaser: 'Dissecação minuciosa de uma operação real de R$ 200.000: parcelas, lance embutido, contemplação e lucro de R$ 38.000.',
    sections: [
      {
        subtitle: 'Os Parâmetros da Operação',
        paragraphs: [
          'Vejamos a anatomia exata de um estudo de caso executado por cliente do método Alavancagem Visionária:',
          '• Crédito: R$ 200.000,00 | Prazo: 180 meses | Taxa Admin: 16% total.',
          '• Parcela integral: R$ 1.288,00/mês.',
          '• Estratégia adotada: Oferta de Lance Embutido de 30% (R$ 60.000) + Lance do Próprio Bolso de 15% (R$ 30.000).',
          '• Contemplação alcançada no 5º mês. Total pago em parcelas até lá: R$ 6.440,00.',
          '• Crédito líquido disponibilizado: R$ 140.000 (após desconto do lance embutido) ou R$ 170.000 se mantido o valor cheio e abatido nas parcelas residuais.',
          '• Cota vendida no mercado com ágio líquido de R$ 38.000,00. Retorno sobre o caixa desembolsado (R$ 6.440 + R$ 30.000 do lance): 104,2% em 5 meses!'
        ],
        table: {
          headers: ['Métrica', 'Valor'],
          rows: [
            ['Desembolso em Parcelas', 'R$ 6.440,00'],
            ['Desembolso no Lance Próprio', 'R$ 30.000,00'],
            ['Total Desembolsado', 'R$ 36.440,00'],
            ['Valor do Ágio Recebido', 'R$ 38.000,00 (líquido)'],
            ['Retorno Total Devolvido ao Investidor', 'R$ 74.440,00'],
            ['Tempo de Execução', '5 meses']
          ]
        }
      }
    ],
    keyTakeaways: [
      'O lance embutido potencializa sua capacidade de lance sem exigir 100% de dinheiro vivo.',
      'O lucro de R$ 38.000 em 5 meses superou 4 anos de rendimento do CDI para o mesmo capital.',
      'Tudo documentado e transferido formalmente com anuência da administradora.'
    ],
    actionStep: 'Replique essa simulação no simulador da nossa aplicação para o valor que você tem em mente.'
  },
  {
    id: 12,
    numberFormatted: 'CAPÍTULO 12',
    title: 'Como Escolher o Melhor Grupo de Consórcio',
    category: 'fundamentos',
    readTimeMinutes: 6,
    teaser: 'Os 6 critérios eliminatórios para não cair em grupos travados e garantir altas taxas de contemplação por assembleia.',
    sections: [
      {
        subtitle: 'Checklist de Análise do Grupo',
        paragraphs: [
          'Não entre no primeiro grupo que o gerente do seu banco oferecer. Grupos bancários generalistas costumam ter taxas de administração abusivas e baixa quantidade de contemplações por mês.',
          'Busque administradoras especializadas independentes e analise os seguintes critérios:',
          '1. Volume de Contemplações Mensais: O grupo contempla 3, 5, 10 ou mais cotas por mês entre sorteio e lances?',
          '2. Saldo do Fundo Comum: O fundo está superavitário para manter o ritmo de entregas mesmo com oscilações da economia?',
          '3. Média Histórica de Lances: Os últimos 6 meses mostram estabilidade na faixa de lances vencedores?',
          '4. Regras de Desempate: Como a administradora desempata lances iguais (número da cota, proximidade da pedra chave da loteria federal)?',
          '5. Possibilidade de Lance Embutido: O grupo aceita até 30% ou 50% de lance embutido?',
          '6. Opção de Redução de Parcela: Após o lance, você pode optar por reduzir o valor da parcela mensal mantendo o prazo (ideal para investidores de fluxo de caixa)?'
        ]
      }
    ],
    keyTakeaways: [
      'A escolha do grupo determina 70% do sucesso da sua velocidade de contemplação.',
      'Exija o extrato dos últimos 6 meses da assembleia antes de assinar o contrato.',
      'Prefira grupos com histórico consistente de contemplações múltiplas por mês.'
    ],
    actionStep: 'Peça ao seu consultor o espelho de assembleia dos últimos 3 meses do grupo que ele está te indicando.'
  },
  {
    id: 13,
    numberFormatted: 'CAPÍTULO 13',
    title: 'Estratégias de Contemplação Rápida',
    category: 'estrategia',
    readTimeMinutes: 7,
    teaser: 'Táticas avançadas de calendário, meses de menor concorrência (janeiro/fevereiro) e otimização de lances livres.',
    quote: {
      text: 'O investidor amador dá lances nos meses em que todos têm dinheiro (novembro e dezembro). O investidor visionário dá o bote em janeiro e fevereiro, quando a concorrência está descapitalizada.',
      author: 'Samuel Shepard Fragoso'
    },
    sections: [
      {
        subtitle: 'Sazonalidade das Assembleias',
        paragraphs: [
          'Existe um comportamento psicológico previsível nos grupos de consórcio:',
          '• Novembro e Dezembro: Lances disparam devido ao 13º salário e bônus de fim de ano. Concorrência máxima.',
          '• Janeiro a Março: Queda brusca na média de lances devido a despesas de início de ano (IPVA, IPTU, matrículas escolares). Momento de ouro para dar o lance e vencer com percentuais menores!',
          '• Julho e Agosto: Segundo momento favorável do ano, com estabilização das assembleias.'
        ]
      }
    ],
    keyTakeaways: [
      'Aproveite a sazonalidade a seu favor para vencer com lances menores.',
      'Combine lance livre com lance embutido para maximizar o percentual ofertado.',
      'Monitore a curva histórica de lances mês a mês.'
    ],
    actionStep: 'Marque no seu calendário as assembleias dos meses de baixa sazonalidade para planejar suas ofertas mais agressivas.'
  },
  {
    id: 14,
    numberFormatted: 'CAPÍTULO 14',
    title: 'Plataformas de Venda de Carta Contemplada',
    category: 'venda-tributacao',
    readTimeMinutes: 5,
    teaser: 'Onde encontrar compradores qualificados: marketplaces especializados, corretores parceiros e venda direta com segurança jurídica.',
    sections: [
      {
        subtitle: 'Canais de Distribuição da Carta',
        paragraphs: [
          'Uma vez contemplada, sua cota é um ativo de alta demanda no mercado financeiro. Os principais canais de venda são:',
          '1. Plataformas Online Especializadas em Cotas Contempladas.',
          '2. Corretores de Imóveis e Correspondentes Bancários locais que precisam atender clientes com pressa e sem crédito pré-aprovado.',
          '3. Venda Direta para Investidores e Empresários do seu círculo de relacionamentos.'
        ],
        callout: {
          type: 'alerta-sunset',
          title: 'Segurança na Transferência',
          content: 'NUNCA passe procurações ou assine termos definitivos antes de confirmar a compensação do ágio na sua conta bancária. A transferência de titularidade é intermediada e validada diretamente pela própria administradora de consórcio.',
          highlightText: 'Dinheiro na conta primeiro, validação na administradora em seguida.'
        }
      }
    ],
    keyTakeaways: [
      'Existe um mercado secundário bilionário e ávido por cartas contempladas.',
      'Corretores de imóveis e correspondentes são seus maiores aliados comerciais.',
      'A transferência é sempre formalizada pela administradora oficial do grupo.'
    ],
    actionStep: 'Crie uma lista de 3 corretores e escritórios de crédito na sua cidade para oferecer suas futuras cotas contempladas.'
  },
  {
    id: 15,
    numberFormatted: 'CAPÍTULO 15',
    title: 'Tributação Sobre o Lucro',
    category: 'venda-tributacao',
    readTimeMinutes: 6,
    teaser: 'Tudo sobre Imposto de Renda (GCAP), tributação sobre ganho de capital na cessão de direitos e como declarar sem erros na Receita Federal.',
    sections: [
      {
        subtitle: 'Como a Receita Federal Enxerga a Cessão de Direitos',
        paragraphs: [
          'A venda de uma cota de consórcio contemplada com ágio configura juridicamente uma Cessão de Direitos de Crédito.',
          'O lucro tributável é a diferença positiva entre o valor total recebido na venda da cota e o custo de aquisição (total das parcelas e lances efetivamente pagos pelo titular até a data da venda).',
          'Esse ganho de capital está sujeito à tabela progressiva de Ganho de Capital da Receita Federal (alíquota inicial de 15% para ganhos até R$ 5 milhões).'
        ],
        callout: {
          type: 'regulacao-blue',
          title: 'Programa GCAP & DARF',
          content: 'O imposto sobre o ganho de capital deve ser apurado através do programa GCAP da Receita Federal e pago via DARF até o último dia útil do mês seguinte ao recebimento do ágio.',
          highlightText: 'Planejamento tributário transparente evita malha fina.'
        }
      }
    ],
    keyTakeaways: [
      'O custo de aquisição é a soma exata de tudo o que você pagou à administradora.',
      'O lucro (ágio) é tributado como Ganho de Capital (alíquota padrão de 15%).',
      'Mantenha todos os comprovantes bancários e termos de cessão arquivados por 5 anos.'
    ],
    actionStep: 'Abra uma pasta no seu computador para guardar os comprovantes de cada parcela paga e o contrato assinado da sua cota.'
  },
  {
    id: 16,
    numberFormatted: 'CAPÍTULO 16',
    title: 'Reinvestimento Inteligente',
    category: 'estrategia',
    readTimeMinutes: 5,
    teaser: 'A fórmula dos juros compostos aplicada ao consórcio: da primeira cota ao portfólio perpétuo de renda passiva.',
    sections: [
      {
        subtitle: 'A Velocidade do Reinvestimento',
        paragraphs: [
          'Quando seu capital retorna multiplicado após a venda da carta, o maior risco é o desvio de foco. O investidor de sucesso aplica a "Regra 70/30":',
          '• 70% do lucro é reinvestido imediatamente em novas cotas e reserva para lances.',
          '• 30% pode ser destinado à diversificação em ativos de liquidez diária ou recompensa pessoal.'
        ]
      }
    ],
    keyTakeaways: [
      'A velocidade de enriquecimento está na taxa de reinvestimento do ágio.',
      'A regra 70/30 equilibra expansão acelerada de patrimônio com liquidez e motivação.',
      'Com o tempo, o próprio rendimento das operações anteriores paga as novas cotas.'
    ],
    actionStep: 'Defina hoje qual percentual dos seus futuros lucros será reinvestido obrigatoriamente no método.'
  },
  {
    id: 17,
    numberFormatted: 'CAPÍTULO 17',
    title: 'Consórcio de Carro: Oportunidades e Riscos',
    category: 'modalidades',
    readTimeMinutes: 6,
    teaser: 'Como navegar na depreciação veicular, giro de frotas e estratégias para motoristas executivos e empresas de locação.',
    sections: [
      {
        subtitle: 'Oportunidades e Cuidados com Veículos',
        paragraphs: [
          'Diferente do imóvel, o veículo sofre depreciação de mercado após sair da concessionária. Por isso, a estratégia com consórcio automotivo deve focar em duas abordagens:',
          '1. Venda Rápida da Carta Contemplada: Capturar o ágio imediatamente sem retirar o carro físico.',
          '2. Aquisição para Renda/Locação: Retirar veículos semi-novos ou utilitários para alugar para motoristas ou empresas, onde o faturamento do aluguel supere a parcela e a depreciação.'
        ]
      }
    ],
    keyTakeaways: [
      'No consórcio de automóveis, a velocidade de giro é essencial.',
      'Se for retirar o bem, certifique-se de que ele é um ativo produtivo (gera caixa).',
      'Evite usar o crédito para adquirir veículos de luxo que consomem manutenção e IPVA elevado sem gerar renda.'
    ],
    actionStep: 'Avalie se sua intenção é o lucro com ágio ou a operação de frotas para locação.'
  },
  {
    id: 18,
    numberFormatted: 'CAPÍTULO 18',
    title: 'Consórcio de Caminhão: O Mercado em Expansão',
    category: 'modalidades',
    readTimeMinutes: 6,
    teaser: 'Por que o agronegócio e a mineração pagam os maiores ágios do mercado por cartas contempladas de pesados.',
    sections: [
      {
        subtitle: 'A Força do Agronegócio e Frotas Pesadas',
        paragraphs: [
          'No Centro-Oeste, Sul e Sudeste do Brasil, a safra de grãos e a cadeia produtiva não podem esperar meses por aprovação de crédito bancário. Quando a safra começa, as transportadoras precisam de caminhões rodando imediatamente.',
          'Isso cria uma janela de oportunidade fantástica para quem possui cartas contempladas de pesados prontas para faturamento.'
        ]
      }
    ],
    keyTakeaways: [
      'O mercado de pesados é impulsionado pelo agronegócio e exportações.',
      'Empresas compram cartas com ágio para não perder contratos de frete lucrativos.',
      'Tíquetes elevados geram lucros nominais de R$ 60 mil a R$ 150 mil por carta.'
    ],
    actionStep: 'Consulte administradoras que possuam grupos específicos para a linha pesada e agrícola.'
  },
  {
    id: 19,
    numberFormatted: 'CAPÍTULO 19',
    title: 'Como Avaliar o Potencial de Lucro',
    category: 'estrategia',
    readTimeMinutes: 5,
    teaser: 'As métricas financeiras essenciais: Payback, TIR (Taxa Interna de Retorno) e ROI sobre o capital próprio investido.',
    sections: [
      {
        subtitle: 'As 3 Métricas que o Investidor Visionário Mede',
        paragraphs: [
          'Não avalie o consórcio pelo valor da parcela ou pelo prazo total. Avalie por:',
          '1. ROI s/ Caixa Desembolsado: (Ágio Líquido ÷ Total Pago) × 100.',
          '2. Payback Estimado: Quantos meses até o retorno do capital investido após a contemplação.',
          '3. Custo Efetivo do Crédito vs. Custo de Oportunidade da Selic.'
        ]
      }
    ],
    keyTakeaways: [
      'Foque no retorno percentual sobre o dinheiro que realmente saiu do seu bolso.',
      'Compare a TIR da operação com outros investimentos tradicionais do mercado.',
      'A assimetria positiva é a marca registrada da Alavancagem Visionária.'
    ],
    actionStep: 'Use a calculadora de ROI do nosso aplicativo para comparar seus cenários de investimento.'
  },
  {
    id: 20,
    numberFormatted: 'CAPÍTULO 20',
    title: 'Checklist do Investidor Preparado',
    category: 'mindset-gestao',
    readTimeMinutes: 6,
    teaser: 'O checklist operacional com 10 pontos de controle antes de comprar qualquer cota de consórcio.',
    sections: [
      {
        subtitle: 'Os 10 Mandamentos do Investidor de Consórcio',
        paragraphs: [
          'Antes de assinar qualquer proposta de adesão, certifique-se de preencher todos os itens deste checklist:',
          '1. Administradora autorizada e fiscalizada pelo BACEN.',
          '2. Grupo com pelo menos 1 ano de histórico de assembleias.',
          '3. Existência de lances embutidos de 30% a 50% previstos em contrato.',
          '4. Regra clara para dedução do lance (redução do valor da parcela ou do prazo).',
          '5. Fundo de reserva transparente e saudável.',
          '6. Parcela mensal que represente no máximo 15% a 20% da sua renda mensal disponível.',
          '7. Reserva para lance livre guardada em aplicação com liquidez diária (100% CDI).',
          '8. Conhecimento dos índices de correção contratual (INCC para imóveis, FIPE/IPCA para veículos).',
          '9. Rede de contatos ou plataformas mapeadas para venda da carta.',
          '10. Clareza do objetivo final: giro de ágio ou patrimônio de renda passiva.'
        ]
      }
    ],
    keyTakeaways: [
      'Nunca entre em um grupo sem validar os 10 pontos de controle.',
      'A disciplina operacional separa o investidor profissional do aventureiro.',
      'O checklist protege seu capital contra surpresas contratuais.'
    ],
    actionStep: 'Acesse a aba "Checklist" no nosso aplicativo e marque os itens já validados para o seu projeto.'
  },
  {
    id: 21,
    numberFormatted: 'CAPÍTULO 21',
    title: 'O Poder do Tempo no Consórcio',
    category: 'fundamentos',
    readTimeMinutes: 5,
    teaser: 'Como a paciência estratégica e a diluição do custo transformam o tempo no seu maior aliado patrimonial.',
    sections: [
      {
        subtitle: 'O Tempo a Favor de Quem Sabe Esperar',
        paragraphs: [
          'No financiamento, cada mês que passa representa juros pagos ao banco. No consórcio, cada mês que passa representa mais recursos acumulados no Fundo Comum e maior probabilidade estatística de contemplação por sorteio ou redução da média de lances.',
          'O investidor que entende a curva de maturação do grupo joga com as probabilidades matemáticas a seu favor.'
        ]
      }
    ],
    keyTakeaways: [
      'O tempo trabalha a favor do consorciado e contra o tomador de financiamento bancário.',
      'Grupos em andamento possuem dados estatísticos consolidados que eliminam suposições.',
      'A consistência nos pagamentos garante sua participação ininterrupta em todas as assembleias.'
    ],
    actionStep: 'Considere a aquisição de cotas em grupos em andamento para encurtar o tempo até o encerramento.'
  },
  {
    id: 22,
    numberFormatted: 'CAPÍTULO 22',
    title: 'Diferença Entre Lance Livre e Lance Fixo',
    category: 'lances-calculos',
    readTimeMinutes: 6,
    teaser: 'A mecânica detalhada das modalidades de lance: como escolher entre a concorrência aberta e o sorteio entre os fixos.',
    sections: [
      {
        subtitle: 'Lance Livre vs. Lance Fixo',
        paragraphs: [
          '• Lance Livre: Qualquer percentual de parcelas pode ser ofertado. Quem ofertar o maior percentual de amortização do saldo devedor leva a cota contemplada.',
          '• Lance Fixo: A administradora estipula um percentual exato (ex: 20%, 30% ou 50%). Todos os consorciados que ofertam esse valor concorrem em um sub-sorteio exclusivo entre eles.',
          'O lance fixo é excelente para quem não possui o maior capital do grupo, mas quer aumentar drasticamente suas chances em relação ao sorteio geral!'
        ],
        table: {
          headers: ['Característica', 'Lance Livre', 'Lance Fixo'],
          rows: [
            ['Percentual Ofertado', 'Variável (vence o maior %)', 'Pré-fixado em regulamento (ex: 30%)'],
            ['Critério de Vitória', 'Maior número de parcelas/percentual', 'Sorteio exclusivo entre quem ofertou o fixo'],
            ['Ideal Para', 'Investidores com alto caixa disponível', 'Investidores com capital moderado']
          ]
        }
      }
    ],
    keyTakeaways: [
      'Lance livre recompensa o maior percentual ofertado.',
      'Lance fixo cria um sorteio restrito com probabilidades muito maiores de vitória.',
      'Estrategistas alternam entre fixo e livre conforme a movimentação de cada assembleia.'
    ],
    actionStep: 'Verifique no regulamento do seu grupo qual é o percentual exigido para o lance fixo e se você se qualifica para ofertá-lo.'
  },
  {
    id: 23,
    numberFormatted: 'CAPÍTULO 23',
    title: 'Como Funciona o Lance Embutido',
    category: 'lances-calculos',
    readTimeMinutes: 7,
    teaser: 'A ferramenta secreta para dar lances robustos utilizando até 30% ou 50% do valor da própria carta de crédito.',
    quote: {
      text: 'O lance embutido é a alavanca da alavanca: você utiliza o próprio crédito futuro para antecipar a contemplação presente.',
      author: 'Samuel Shepard Fragoso'
    },
    sections: [
      {
        subtitle: 'A Mecânica do Lance Embutido',
        paragraphs: [
          'O lance embutido permite que você use uma parcela do valor da sua própria carta de crédito como lance na assembleia.',
          'Exemplo: Você possui uma carta de R$ 300.000 em um grupo que permite 30% de lance embutido (R$ 90.000).',
          'Ao ofertar o lance embutido de R$ 90.000 e ser contemplado, a administradora desconta esse valor da carta e você recebe R$ 210.000 líquidos em mãos para comprar seu imóvel ou carro, sem ter tirado 1 real de lance do bolso!',
          'Se você somar R$ 30.000 do seu bolso (lance livre) aos R$ 90.000 embutidos, sua oferta total será de R$ 120.000 (40% da cota), tornando sua oferta altamente competitiva.'
        ],
        callout: {
          type: 'visionario',
          title: 'A Grande Vantagem do Embutido',
          content: 'Você não precisa se descapitalizar para ser contemplado. O lance embutido equaliza as forças entre quem tem muito dinheiro em caixa e o investidor inteligente que usa a regra do jogo.',
          highlightText: 'Mais poder de lance sem necessidade de liquidez imediata.'
        }
      }
    ],
    keyTakeaways: [
      'O lance embutido é deduzido do crédito total contratado.',
      'Permite competir com lances altos mesmo com pouco dinheiro em caixa.',
      'Pode ser somado com lances do próprio bolso e com o FGTS (em cotas imobiliárias).'
    ],
    actionStep: 'Calcule quanto ficaria seu crédito líquido ao utilizar a porcentagem máxima de lance embutido permitida pela sua cota.'
  },
  {
    id: 24,
    numberFormatted: 'CAPÍTULO 24',
    title: 'O Impacto da Taxa Administrativa no Lucro',
    category: 'lances-calculos',
    readTimeMinutes: 5,
    teaser: 'Como a taxa de administração é calculada, por que ela não incide juros sobre juros e como ela se dilui no tempo.',
    sections: [
      {
        subtitle: 'Entendendo a Taxa de Administração',
        paragraphs: [
          'Diferente das taxas de juros bancárias que operam sob regime composto (juros sobre juros / Tabela Price ou SAC), a taxa de administração do consórcio é simples e fixa sobre o valor do crédito.',
          'Uma taxa de 18% em um plano de 180 meses equivale a exatamente 0,10% ao mês (ou 1,2% ao ano).',
          'Isso é infinitamente menor do que qualquer CET (Custo Efetivo Total) de linhas de crédito bancárias no Brasil.'
        ]
      }
    ],
    keyTakeaways: [
      'A taxa de administração é linear e previsível.',
      'Não há anatocismo (cobrança de juros sobre juros).',
      'Compare sempre a taxa de administração anualizada com a taxa Selic vigente.'
    ],
    actionStep: 'Divida a taxa total do seu consórcio pelo número de anos do plano para descobrir a taxa anual real.'
  },
  {
    id: 25,
    numberFormatted: 'CAPÍTULO 25',
    title: 'Como Organizar Documentação Para Venda da Carta',
    category: 'venda-tributacao',
    readTimeMinutes: 5,
    teaser: 'O dossiê do investidor: extrato da cota, ata de contemplação, termo de cessão e comprovantes para negociações ágeis.',
    sections: [
      {
        subtitle: 'O Dossiê da Cota Contemplada',
        paragraphs: [
          'Para vender sua carta com rapidez e transmitir total credibilidade ao comprador, monte uma pasta digital organizada contendo:',
          '1. Extrato atualizado da cota direto do portal da administradora.',
          '2. Ata oficial da assembleia em que a cota foi contemplada.',
          '3. Espelho com saldo devedor atualizado e valor exato da parcela mensal residual.',
          '4. Minuta padrão do Termo de Cessão e Transferência da administradora.',
          '5. Certidões negativas básicas do vendedor para agilizar a análise de crédito da administradora.'
        ]
      }
    ],
    keyTakeaways: [
      'Documentação organizada transmite profissionalismo e acelera o fechamento da venda.',
      'O comprador quer ver o extrato oficial e a comprovação da contemplação.',
      'A administradora faz a análise cadastral do novo comprador antes de formalizar a troca de titularidade.'
    ],
    actionStep: 'Baixe hoje mesmo o extrato completo da sua cota no aplicativo da administradora.'
  },
  {
    id: 26,
    numberFormatted: 'CAPÍTULO 26',
    title: 'Vantagens do Consórcio Sobre o Financiamento Bancário',
    category: 'fundamentos',
    readTimeMinutes: 6,
    teaser: 'O quadro comparativo definitivo: economia de até 60% no valor total pago pelo mesmo patrimônio.',
    sections: [
      {
        subtitle: 'O Duelo Definitivo: Consórcio vs Financiamento',
        paragraphs: [
          'Quando colocamos lado a lado a compra de um imóvel de R$ 500.000 através de financiamento bancário e através de consórcio estruturado:',
          '• Financiamento (30 anos): Entrada de R$ 100.000 + parcelas que totalizam mais de R$ 1.350.000 ao longo do prazo. Você paga 2 a 3 imóveis e fica com apenas 1.',
          '• Consórcio (15 anos): Sem entrada obrigatória no início + taxa administrativa diluída. Total pago: cerca de R$ 590.000. Uma economia líquida de mais de R$ 750.000!',
          'Com essa economia colossal, o investidor adquire um segundo imóvel inteiro!'
        ]
      }
    ],
    keyTakeaways: [
      'A economia do consórcio permite a compra de um segundo patrimônio com a diferença de juros economizados.',
      'No consórcio você é credor do grupo, não refém do sistema bancário.',
      'A flexibilidade para transferir, quitar ou trocar o bem é incomparavelmente superior.'
    ],
    actionStep: 'Faça a conta de quanto você economizará no seu próximo projeto utilizando consórcio em vez de financiamento.'
  },
  {
    id: 27,
    numberFormatted: 'CAPÍTULO 27',
    title: 'Estratégia de Compra de Múltiplas Cotas',
    category: 'mindset-gestao',
    readTimeMinutes: 6,
    teaser: 'Como investir em 3 ou 5 cotas menores em vez de 1 cota gigante, multiplicando as probabilidades matemáticas de sorteio e flexibilidade de venda.',
    sections: [
      {
        subtitle: 'A Estratégia das Cotas Fracionadas',
        paragraphs: [
          'Em vez de comprar 1 cota de R$ 600.000, compre 3 cotas de R$ 200.000 no mesmo grupo ou em grupos diferentes.',
          'Vantagens estratégicas:',
          '1. Probabilidade Multiplicada: Você concorre com 3 números diferentes em cada sorteio mensal.',
          '2. Liquidez em Fatias: Se você for contemplado em 1 cota, você pode vendê-la para gerar caixa e manter as outras duas ativas, ou comprar um bem menor sem precisar liquidar todo o crédito.',
          '3. Flexibilidade de Lances: Você pode concentrar seus recursos de lance em 1 cota de cada vez, alternando conforme as oportunidades de cada assembleia.'
        ]
      }
    ],
    keyTakeaways: [
      'Dividir o crédito total em cotas menores aumenta a flexibilidade e as chances de contemplação.',
      'A liquidez de cartas de R$ 150k a R$ 250k é muito superior à de cartas de R$ 1 milhão.',
      'Você pode juntar as 3 cartas contempladas para comprar um único imóvel de R$ 600.000 no futuro.'
    ],
    actionStep: 'Se você planeja um crédito de valor alto, solicite ao seu consultor a cotação dividida em 2 ou 3 contratos menores.'
  },
  {
    id: 28,
    numberFormatted: 'CAPÍTULO 28',
    title: 'Como Precificar Sua Carta Contemplada',
    category: 'venda-tributacao',
    readTimeMinutes: 6,
    teaser: 'A fórmula de mercado para calcular o valor justo do ágio sem afastar compradores e sem deixar dinheiro na mesa.',
    sections: [
      {
        subtitle: 'A Fórmula de Precificação do Ágio',
        paragraphs: [
          'O valor do ágio não é definido por achismo. O mercado segue uma métrica clara:',
          'Ágio Médio de Mercado = (Valor Total Pago até a data) + (15% a 30% do Valor Total do Crédito da Carta, a depender do prazo residual e valor da parcela).',
          'Cartas com parcelas baixas e prazos longos atraem ágios maiores porque facilitam a aprovação cadastral e cabem no orçamento do comprador final.'
        ],
        formula: {
          title: 'Fórmula do Preço de Venda da Carta (PV)',
          expression: 'PV = Total Desembolsado + (Crédito × Fator de Mercado %)',
          description: 'Onde o Fator de Mercado varia de 15% a 25% para imóveis e 10% a 20% para automóveis.',
          example: 'Carta de R$ 200k com R$ 10k pagos. Ágio de 20% (R$ 40k). Preço de venda: R$ 10k + R$ 40k = R$ 50k à vista.'
        }
      }
    ],
    keyTakeaways: [
      'O ágio varia conforme o valor da parcela residual e a atratividade do crédito.',
      'Cartas com parcelas reduzidas têm maior valor de mercado.',
      'Pesquise as cotações do mês nos portais de cartas contempladas antes de anunciar.'
    ],
    actionStep: 'Consulte nossa tabela de precificação integrada para estimar o ágio potencial da sua cota.'
  },
  {
    id: 29,
    numberFormatted: 'CAPÍTULO 29',
    title: 'Como o Consórcio Protege Seu Patrimônio',
    category: 'mindset-gestao',
    readTimeMinutes: 5,
    teaser: 'Blindagem financeira, proteção contra a inflação via reajustes e segurança jurídica garantida por lei federal.',
    sections: [
      {
        subtitle: 'Proteção Patrimonial e Inflacionária',
        paragraphs: [
          'Em tempos de volatilidade econômica, o consórcio atua como um escudo protetor:',
          '• Reajuste Positivo da Carta: A cada aniversário do grupo, a carta é corrigida pelo índice do setor (INCC para imóveis ou FIPE/IPCA para autos). Seu poder de compra é blindado contra a inflação.',
          '• Patrimônio Estruturado: Enquanto a cota não é contemplada, ela representa um direito creditório sólido, desvinculado das oscilações diárias da bolsa de valores.',
          '• Segurança Jurídica: Os recursos do Fundo Comum não se misturam com o patrimônio da administradora (Patrimônio de Afetação), garantindo segurança total mesmo em caso improvável de liquidação da empresa.'
        ]
      }
    ],
    keyTakeaways: [
      'A correção anual da carta garante que a inflação não corroa seu poder de compra.',
      'O patrimônio dos grupos é segregado e protegido por lei federal.',
      'Excelente ferramenta para blindagem patrimonial e planejamento sucessório.'
    ],
    actionStep: 'Verifique no seu contrato qual índice de correção é aplicado e em qual mês ocorre o reajuste anual.'
  },
  {
    id: 30,
    numberFormatted: 'CAPÍTULO 30',
    title: 'A Importância do Mindset do Investidor',
    category: 'mindset-gestao',
    readTimeMinutes: 5,
    teaser: 'Como desenvolver a mentalidade de longo prazo, controle emocional nas assembleias e foco no processo matemático.',
    quote: {
      text: 'No mercado financeiro, a paciência dos visionários é remunerada pela impaciência dos imediatistas.',
      author: 'Samuel Shepard Fragoso'
    },
    sections: [
      {
        subtitle: 'A Psicologia do Sucesso no Consórcio',
        paragraphs: [
          'Investir em consórcio exige disciplina e inteligência emocional. O investidor amador se frustra quando não é sorteado no primeiro mês.',
          'O investidor visionário entende que cada mês sem sorteio é um mês de acúmulo de capital e redução da concorrência no grupo. A vitória é uma questão de tempo e estratégia, nunca de sorte.'
        ]
      }
    ],
    keyTakeaways: [
      'Elimine a mentalidade de loteria: trate o consórcio como alocação estratégica de capital.',
      'Mantenha a regularidade nos aportes independentemente do cenário externo.',
      'A visão de longo prazo é o que separa os investidores prósperos dos que desistem no meio do caminho.'
    ],
    actionStep: 'Escreva seus compromissos financeiros e mantenha a visão de 3 a 5 anos sempre clara.'
  },
  {
    id: 31,
    numberFormatted: 'CAPÍTULO 31',
    title: 'A Visão do Investidor de Perfil Moderado',
    category: 'mindset-gestao',
    readTimeMinutes: 5,
    teaser: 'Estratégias equilibradas para quem busca segurança, parcelas suaves e contemplações planejadas em 12 a 24 meses.',
    sections: [
      {
        subtitle: 'O Modelo Moderado: Equilíbrio e Previsibilidade',
        paragraphs: [
          'O investidor moderado não busca correr riscos com lances agressivos imediatos. Sua estratégia se baseia em:',
          '• Aportes mensais confortáveis (abaixo de 10% da sua renda líquida).',
          '• Acúmulo de reserva para ofertar lances fixos ou lances moderados após 12 a 18 meses de grupo.',
          '• Foco na aquisição de imóveis para renda de aluguel ou quitação programada de patrimônio.'
        ]
      }
    ],
    keyTakeaways: [
      'O perfil moderado prioriza tranquilidade no fluxo de caixa.',
      'O lance fixo é a ferramenta predileta desse investidor.',
      'Excelente estratégia para transição suave de carreira e aposentadoria imobiliária.'
    ],
    actionStep: 'Se o seu perfil é moderado, priorize cotas com prazos mais longos e parcelas reduzidas.'
  },
  {
    id: 32,
    numberFormatted: 'CAPÍTULO 32',
    title: 'Perfil Agressivo: Usando o Consórcio Como Alavanca',
    category: 'mindset-gestao',
    readTimeMinutes: 6,
    teaser: 'Como investidores arrojados combinam lances livres máximos, lances embutidos agressivos e giro rápido de 3 a 4 cartas por ano.',
    quote: {
      text: 'O investidor agressivo não espera: ele cria a contemplação combinando caixa próprio, lance embutido e timing cirúrgico de assembleias.',
      author: 'Samuel Shepard Fragoso'
    },
    sections: [
      {
        subtitle: 'A Estrutura do Investidor Agressivo',
        paragraphs: [
          'O perfil agressivo atua como um verdadeiro operador de mercado de crédito:',
          '• Entra em grupos novos ou em andamento já com capital pronto para ofertar lances livres na casa de 40% a 60% (somando recurso próprio + embutido).',
          '• Busca contemplação nos primeiros 3 a 6 meses.',
          '• Transfere a carta imediatamente cobrando ágio de mercado e repete o processo em novos grupos simultaneamente.',
          'Esse modelo gera uma esteira contínua de monetização e receitas recorrentes de ágio.'
        ]
      }
    ],
    keyTakeaways: [
      'O perfil agressivo utiliza o consórcio como mesa de operações de crédito.',
      'A velocidade de giro do capital maximiza a Taxa Interna de Retorno anual.',
      'Requer controle rígido de liquidez e relacionamento estreito com consultores especializados.'
    ],
    actionStep: 'Avalie se você tem a disciplina e a reserva de capital necessárias para operar na esteira agressiva de contemplações.'
  },
  {
    id: 33,
    numberFormatted: 'CAPÍTULO 33',
    title: 'Consórcio Como Reserva de Patrimônio',
    category: 'mindset-gestao',
    readTimeMinutes: 5,
    teaser: 'Como utilizar o consórcio para blindagem de longo prazo, previdência privada independente e sucessão familiar descomplicada.',
    sections: [
      {
        subtitle: 'A Previdência Imobiliária Visionária',
        paragraphs: [
          'Previdências privadas tradicionais cobram taxas de carregamento, taxas de administração sobre todo o saldo e sofrem tributação pesada no resgate.',
          'Ao construir uma carteira de consórcios imobiliários ao longo de 10 a 15 anos, você constrói uma carteira de imóveis geradores de aluguéis corrigidos pela inflação.',
          'Essa renda imobiliária direta é perpétua, imune a quebras de fundos de previdência e facilmente transmissível aos herdeiros.'
        ]
      }
    ],
    keyTakeaways: [
      'Substitua planos de previdência ineficientes por ativos reais geradores de aluguel.',
      'O consórcio permite planejar a compra de 1 imóvel novo a cada 2 ou 3 anos com disciplina.',
      'Patrimônio tangível que garante tranquilidade perpétua para você e sua família.'
    ],
    actionStep: 'Calcule quantos imóveis de aluguel você deseja possuir aos 50 ou 60 anos e trace o plano de cotas correspondente.'
  },
  {
    id: 34,
    numberFormatted: 'CAPÍTULO 34',
    title: 'Construindo uma Carteira Diversificada com Consórcios',
    category: 'mindset-gestao',
    readTimeMinutes: 7,
    teaser: 'A consagração do método: a arquitetura completa da sua carteira balanceando imóveis, pesados, autos e esteira de giro perpétuo.',
    quote: {
      text: 'A Alavancagem Visionária não é um evento isolado, é um estilo de vida financeiro que transforma crédito inteligente em liberdade absoluta.',
      author: 'Samuel Shepard Fragoso'
    },
    sections: [
      {
        subtitle: 'A Estrutura da Carteira Perfeita',
        paragraphs: [
          'Chegamos ao ápice da metodologia Alavancagem Visionária. O investidor consolidado divide sua alocação de crédito em três camadas estratégicas:',
          '1. Camada de Giro Rápido (30% do capital): Cotas de automóveis e cartas menores focadas em contemplação rápida e venda com ágio para gerar liquidez corrente.',
          '2. Camada de Crescimento Patrimonial (50% do capital): Cotas de imóveis residenciais e comerciais destinadas à locação e ganho de capital de longo prazo.',
          '3. Camada Corporativa / Pesados (20% do capital): Cotas de pesados ou grandes frotas focadas em atender demandas B2B com altos ágios nominais.'
        ],
        callout: {
          type: 'visionario',
          title: 'O Manifesto da Liberdade Financeira',
          content: 'Você agora possui todo o conhecimento necessário para não ser mais refém dos juros bancários e construir sua riqueza com o método dos maiores investidores do país. A alavancagem visionária está em suas mãos.',
          highlightText: 'Aja com estratégia. Multiplique com inteligência. Conquiste sua liberdade.'
        }
      }
    ],
    keyTakeaways: [
      'Diversifique suas cotas entre giro de curto prazo e patrimônio de longo prazo.',
      'O crédito estruturado é o maior multiplicador de riqueza da economia moderna.',
      'Você tem nas mãos o guia definitivo para transformar consórcio em liberdade financeira.'
    ],
    actionStep: 'Inicie sua jornada hoje mesmo: entre em contato com Samuel Shepard Fragoso para estruturar sua primeira operação de Alavancagem Visionária!'
  }
];
