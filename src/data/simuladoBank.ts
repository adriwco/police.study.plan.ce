import { SimuladoQuestion } from '@/types/study';

export const SIMULADO_BANK: SimuladoQuestion[] = [
  {
    id: 'sim-03-01',
    moduloId: '03',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'A negação lógica da proposição "Se o suspeito fugiu, então deixou vestígios" é:',
    alternativas: [
      'Se o suspeito não fugiu, então não deixou vestígios.',
      'O suspeito fugiu e não deixou vestígios.',
      'O suspeito não fugiu ou deixou vestígios.',
      'Se o suspeito não deixou vestígios, então não fugiu.',
    ],
    correta: 1,
    comentario:
      'A negação da condicional (P → Q) mantém a primeira e nega a segunda com o conectivo E (P ∧ ¬Q): "O suspeito fugiu e não deixou vestígios".',
  },
  {
    id: 'sim-03-02',
    moduloId: '03',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'A negação da proposição "Todo policial civil porta carteira funcional" é "Nenhum policial civil porta carteira funcional".',
    alternativas: ['Certo', 'Errado'],
    correta: 1,
    comentario:
      'Errado. A negação de "Todo A é B" é "Algum A não é B" (ou "Pelo menos um policial civil não porta carteira funcional"), e nunca "Nenhum".',
  },
  {
    id: 'sim-03-03',
    moduloId: '03',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Uma equipe com 6 investigadores precisa escolher 2 agentes para uma diligência sem distinção de função. Quantas duplas distintas podem ser formadas?',
    alternativas: ['12', '15', '30', '36'],
    correta: 1,
    comentario:
      'Como a ordem não altera a dupla, usa-se Combinação: C(6,2) = (6 × 5) / 2 = 15 duplas.',
  },
  {
    id: 'sim-04-01',
    moduloId: '04',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'Assinale a alternativa em que o uso do acento indicativo de crase está CORRETO:',
    alternativas: [
      'O delegado dirigiu-se à ela durante o depoimento.',
      'A viatura chegou à delegacia às 14 horas.',
      'Os agentes passaram à cumprir o mandado imediatamente.',
      'Entregou o relatório à um escrivão experiente.',
    ],
    correta: 1,
    comentario:
      'Ocorre crase antes de palavra feminina determinada ("à delegacia") e antes de horas exatas ("às 14 horas"). Não há crase antes de pronome pessoal ("ela"), verbo ("cumprir") ou artigo indefinido masculino ("um").',
  },
  {
    id: 'sim-04-02',
    moduloId: '04',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'Na frase "Os policiais, que estavam de folga, prestaram socorro", a retirada das vírgulas mantém a correção gramatical, mas altera o sentido do período.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo. Com vírgulas, a oração adjetiva é explicativa (todos os policiais referidos estavam de folga); sem vírgulas, torna-se restritiva (apenas parte deles estava de folga).',
  },
  {
    id: 'sim-04-03',
    moduloId: '04',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'No trecho "Embora houvesse poucas pistas, a equipe identificou o autor", a conjunção destacada estabelece relação de:',
    alternativas: ['Causa', 'Condição', 'Concessão', 'Consequência'],
    correta: 2,
    comentario:
      '"Embora" é conjunção subordinativa adverbial concessiva, indicando um fato contrário que não impede a realização da oração principal.',
  },
  {
    id: 'sim-05-01',
    moduloId: '05',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'No LibreOffice Calc, ao copiar a fórmula =$A$1+B1 da célula C1 para a célula C2, qual será a fórmula resultante em C2?',
    alternativas: ['=$A$2+B2', '=$A$1+B2', '=$A$1+C2', '=A2+B2'],
    correta: 1,
    comentario:
      '$A$1 é referência absoluta (não muda nem coluna nem linha), enquanto B1 é relativa (ao descer uma linha, vira B2).',
  },
  {
    id: 'sim-05-02',
    moduloId: '05',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'O protocolo SMTP é utilizado para o envio de mensagens de correio eletrônico, enquanto o IMAP permite acessar e sincronizar as mensagens diretamente no servidor.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo. SMTP = envio de e-mails; IMAP e POP3 = recebimento/acesso (IMAP mantém sincronizado no servidor).',
  },
  {
    id: 'sim-05-03',
    moduloId: '05',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'Qual tipo de malware sequestra os dados do computador por meio de criptografia e exige pagamento de resgate para devolução do acesso?',
    alternativas: ['Spyware', 'Rootkit', 'Ransomware', 'Adware'],
    correta: 2,
    comentario:
      'Ransomware criptografa arquivos ou bloqueia o sistema exigindo resgate (ransom), frequentemente em criptomoedas.',
  },
  {
    id: 'sim-06-01',
    moduloId: '06',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'Conforme o art. 5º, XI, da Constituição Federal, a entrada na casa do indivíduo sem seu consentimento durante o período noturno é permitida:',
    alternativas: [
      'Apenas mediante determinação judicial fundamentada.',
      'Em caso de flagrante delito, desastre ou para prestar socorro.',
      'Em qualquer investigação de crime hediondo, por ordem do delegado.',
      'Mediante autorização do Ministério Público.',
    ],
    correta: 1,
    comentario:
      'Ordem judicial só autoriza entrada durante o DIA. À noite, sem consentimento, apenas em flagrante delito, desastre ou para prestar socorro.',
  },
  {
    id: 'sim-06-02',
    moduloId: '06',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'Após a Emenda Constitucional nº 131/2023, o brasileiro nato que adquire voluntariamente outra nacionalidade perde automaticamente a nacionalidade brasileira.',
    alternativas: ['Certo', 'Errado'],
    correta: 1,
    comentario:
      'Errado. A EC 131/2023 extinguiu a perda automática por aquisição de outra nacionalidade; hoje a perda voluntária depende de pedido expresso de renúncia (vedada a apatridia).',
  },
  {
    id: 'sim-06-03',
    moduloId: '06',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Nos termos do art. 144 da Constituição Federal, incumbe com exclusividade as funções de polícia judiciária da União:',
    alternativas: [
      'À Polícia Rodoviária Federal.',
      'Às Polícias Civis dos Estados.',
      'À Polícia Federal.',
      'À Força Nacional de Segurança Pública.',
    ],
    correta: 2,
    comentario:
      'Art. 144, § 1º, IV: a Polícia Federal exerce, com exclusividade, as funções de polícia judiciária da União.',
  },
  {
    id: 'sim-06-04',
    moduloId: '06',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'Segundo a Constituição Federal, são crimes inafiançáveis e IMPRESCRITÍVEIS:',
    alternativas: [
      'Tortura e tráfico ilícito de entorpecentes.',
      'Racismo e ação de grupos armados contra a ordem constitucional e o Estado Democrático.',
      'Terrorismo e crimes hediondos.',
      'Tráfico de drogas e crimes hediondos.',
    ],
    correta: 1,
    comentario:
      'Inafiançáveis e IMPRESCRITÍVEIS (RA-AÇÃO): racismo (inclusive injúria racial equiparada) e ação de grupos armados. Tortura, tráfico, terrorismo e hediondos (3TH) são inafiançáveis e insuscetíveis de graça/anistia, mas são prescritíveis.',
  },
  {
    id: 'sim-07-01',
    moduloId: '07',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'A Administração Pública revoga um ato administrativo válido por motivo de conveniência e oportunidade. Sobre a revogação, é CORRETO afirmar que:',
    alternativas: [
      'Pode ser realizada pelo Poder Judiciário no controle de mérito.',
      'Produz efeitos retroativos (ex tunc) desde a origem do ato.',
      'Incide sobre atos legais e produz efeitos prospectivos (ex nunc), respeitados os direitos adquiridos.',
      'Aplica-se exclusivamente a atos vinculados.',
    ],
    correta: 2,
    comentario:
      'Revogação incide sobre atos válidos e discricionários, só pode ser feita pela própria Administração (nunca pelo Judiciário no mérito) e gera efeitos ex nunc (daqui para frente).',
  },
  {
    id: 'sim-07-02',
    moduloId: '07',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'Pela teoria dos motivos determinantes, se a autoridade exonera servidor de cargo em comissão alegando falta de verba e se comprova que o motivo era falso, o ato é nulo.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo. Embora a exoneração ad nutum dispense motivação, se a Administração declara um motivo, vincula-se à sua veracidade; sendo falso ou inexistente, o ato é nulo.',
  },
  {
    id: 'sim-07-03',
    moduloId: '07',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Na Lei de Improbidade Administrativa (Lei 8.429/1992, após a Lei 14.230/2021), a configuração de qualquer ato de improbidade exige:',
    alternativas: [
      'Apenas culpa grave do agente público.',
      'Conduta dolosa (vontade livre e consciente de alcançar o resultado ilícito).',
      'Condenação criminal prévia transitada em julgado.',
      'Prejuízo econômico obrigatório em todas as modalidades.',
    ],
    correta: 1,
    comentario:
      'A Lei 14.230/2021 extinguiu a modalidade culposa de improbidade administrativa; hoje exige-se dolo específico.',
  },
  {
    id: 'sim-07-04',
    moduloId: '07',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'A distribuição interna de competências dentro da mesma pessoa jurídica (por exemplo, criação de delegacias dentro da Polícia Civil do Estado) denomina-se:',
    alternativas: [
      'Descentralização por outorga.',
      'Desconcentração administrativa.',
      'Delegação por concessão.',
      'Descentralização territorial.',
    ],
    correta: 1,
    comentario:
      'Desconcentração (CO = cria Órgãos) ocorre dentro da mesma pessoa jurídica, com relação de hierarquia. Descentralização (CE = cria Entidades) transfere a outra pessoa jurídica.',
  },
  {
    id: 'sim-08-01',
    moduloId: '08',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'João atira contra Pedro querendo matá-lo, mas, após atingir o braço da vítima, arrepende-se, socorre Pedro imediatamente ao hospital e impede sua morte. João responderá:',
    alternativas: [
      'Por tentativa de homicídio, com pena reduzida de 1/3 a 2/3.',
      'Apenas pelos atos já praticados (lesão corporal), por arrependimento eficaz.',
      'Por arrependimento posterior, com redução de pena.',
      'Ficará totalmente isento de qualquer responsabilidade penal.',
    ],
    correta: 1,
    comentario:
      'Art. 15 do CP: esgotados os atos executórios, se o agente voluntariamente impede a consumação, configura-se arrependimento eficaz e ele responde apenas pelos atos já praticados (lesão corporal).',
  },
  {
    id: 'sim-08-02',
    moduloId: '08',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'Quanto ao tempo do crime, o Código Penal brasileiro adota a teoria da atividade, considerando-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo (macete LUTA): Lugar = Ubiquidade (art. 6º); Tempo = Atividade (art. 4º).',
  },
  {
    id: 'sim-08-03',
    moduloId: '08',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Quando o agente prevê o resultado lesivo como possível, mas acredita sinceramente que conseguirá evitá-lo com sua habilidade, ocorre:',
    alternativas: [
      'Dolo eventual.',
      'Culpa consciente.',
      'Culpa inconsciente.',
      'Dolo direto de segundo grau.',
    ],
    correta: 1,
    comentario:
      'Na culpa consciente o agente prevê o resultado, mas confia que não ocorrerá (não aceita). No dolo eventual, ele prevê e assume o risco ("não se importa").',
  },
  {
    id: 'sim-08-04',
    moduloId: '08',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'No Código Penal, o excesso nas causas excludentes de ilicitude só é punível quando praticado de forma dolosa.',
    alternativas: ['Certo', 'Errado'],
    correta: 1,
    comentario:
      'Errado. O art. 23, parágrafo único, do CP estabelece que o agente responderá pelo excesso doloso ou culposo em qualquer das excludentes.',
  },
  {
    id: 'sim-09-01',
    moduloId: '09',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'Após a Lei nº 14.994/2024, o crime de feminicídio passou a ser tipificado no art. 121-A do Código Penal como:',
    alternativas: [
      'Qualificadora do homicídio com pena de 12 a 30 anos.',
      'Crime autônomo com pena de reclusão de 20 a 40 anos.',
      'Crime autônomo não hediondo com pena de 15 a 30 anos.',
      'Causa de aumento de pena aplicável apenas na violência doméstica.',
    ],
    correta: 1,
    comentario:
      'A Lei 14.994/2024 transformou o feminicídio em crime autônomo e hediondo no art. 121-A do CP, com pena de reclusão de 20 a 40 anos.',
  },
  {
    id: 'sim-09-02',
    moduloId: '09',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'A diferença entre concussão e corrupção passiva reside no núcleo do tipo: na concussão o funcionário público exige vantagem indevida, enquanto na corrupção passiva ele solicita, recebe ou aceita promessa.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo. Concussão (art. 316) = exigir (há imposição/temor); corrupção passiva (art. 317) = solicitar, receber ou aceitar promessa.',
  },
  {
    id: 'sim-09-03',
    moduloId: '09',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Com a Lei 14.994/2024, quando o crime de ameaça (art. 147 do CP) é cometido contra mulher por razões da condição do sexo feminino:',
    alternativas: [
      'Continua dependendo de representação da vítima, mas com pena aumentada de 1/3.',
      'A pena é aplicada em dobro e a ação penal passa a ser pública incondicionada.',
      'Passa a ser crime de ação penal privada.',
      'Exige laudo pericial para instauração de inquérito.',
    ],
    correta: 1,
    comentario:
      'A Lei 14.994/2024 acrescentou os §§ 1º e 2º ao art. 147 do CP: aplica-se a pena em dobro e a ação penal torna-se pública incondicionada.',
  },
  {
    id: 'sim-10-01',
    moduloId: '10',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado: 'Sobre o Inquérito Policial, assinale a alternativa CORRETA:',
    alternativas: [
      'O delegado pode arquivar o inquérito quando constatar atipicidade manifesta.',
      'O inquérito é indispensável para o oferecimento da denúncia pelo Ministério Público.',
      'A autoridade policial não pode mandar arquivar autos de inquérito (indisponibilidade).',
      'O prazo ordinário no CPP para conclusão com investigado solto é de 10 dias.',
    ],
    correta: 2,
    comentario:
      'Art. 17 do CPP: a autoridade policial nunca pode arquivar o inquérito. Ele é dispensável (se o MP já tiver elementos) e o prazo para solto no CPP é de 30 dias.',
  },
  {
    id: 'sim-10-02',
    moduloId: '10',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'O delegado de polícia pode arbitrar fiança nos crimes cuja pena privativa de liberdade máxima não seja superior a 4 anos.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo (art. 322 do CPP). Nos crimes com pena máxima superior a 4 anos, somente o juiz pode conceder fiança.',
  },
  {
    id: 'sim-10-03',
    moduloId: '10',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Quando o agente é perseguido, logo após o crime, pela autoridade policial em situação que faça presumir ser o autor da infração, caracteriza-se flagrante:',
    alternativas: [
      'Próprio',
      'Impróprio (quase-flagrante)',
      'Presumido (ficto)',
      'Preparado',
    ],
    correta: 1,
    comentario:
      'Art. 302, III, do CPP: perseguição "logo após" = flagrante impróprio (quase-flagrante). Ser encontrado "logo depois" com instrumentos/objetos sem perseguição prévia = flagrante presumido.',
  },
  {
    id: 'sim-10-04',
    moduloId: '10',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'Nos termos da Lei 9.296/1996, a interceptação de comunicações telefônicas:',
    alternativas: [
      'Pode ser decretada diretamente pelo delegado em casos urgentes.',
      'Admite-se em crimes punidos com detenção, desde que graves.',
      'Exige ordem judicial, indícios razoáveis de autoria, impossibilidade de prova por outros meios e fato punido com reclusão.',
      'Tem prazo inicial de 30 dias, improrrogável.',
    ],
    correta: 2,
    comentario:
      'A interceptação exige ordem judicial (reserva de jurisdição), crime punido com reclusão, impossibilidade de prova por outros meios e prazo inicial de 15 dias, renovável.',
  },
  {
    id: 'sim-11-01',
    moduloId: '11',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'No julgamento do RE 635.659 (Tema 506), o STF estabeleceu que, em relação ao porte de maconha para consumo pessoal:',
    alternativas: [
      'A conduta passou a ser totalmente lícita, sem qualquer apreensão da substância.',
      'Configura ilícito administrativo, presumindo-se usuário quem porta até 40 gramas ou 6 plantas-fêmeas (presunção relativa).',
      'A decisão estendeu-se automaticamente a todas as drogas ilícitas.',
      'Impõe prisão em flagrante caso o usuário porte mais de 10 gramas.',
    ],
    correta: 1,
    comentario:
      'O STF manteve a ilicitude administrativa (a droga continua sendo apreendida), fixando o critério objetivo relativo de 40g ou 6 plantas-fêmeas apenas para a maconha.',
  },
  {
    id: 'sim-11-02',
    moduloId: '11',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'Os crimes previstos na Lei de Abuso de Autoridade (Lei 13.869/2019) exigem finalidade específica (dolo específico) de prejudicar outrem, beneficiar a si ou a terceiro, ou agir por mero capricho ou satisfação pessoal.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo (art. 1º, § 1º, da Lei 13.869/2019). Divergência na interpretação da lei ou avaliação de fatos não configura abuso de autoridade.',
  },
  {
    id: 'sim-11-03',
    moduloId: '11',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Com a Lei 14.994/2024, o crime de descumprimento de medida protetiva de urgência (art. 24-A da Lei Maria da Penha) passou a ter pena de:',
    alternativas: [
      'Detenção, de 3 meses a 2 anos.',
      'Reclusão, de 2 a 5 anos, e multa.',
      'Detenção, de 1 a 3 anos.',
      'Reclusão, de 4 a 8 anos.',
    ],
    correta: 1,
    comentario:
      'A Lei 14.994/2024 elevou a pena do art. 24-A para reclusão de 2 a 5 anos e multa (o delegado não arbitra fiança).',
  },
  {
    id: 'sim-11-04',
    moduloId: '11',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'Para a Lei 12.850/2013, considera-se organização criminosa a associação estruturalmente ordenada de:',
    alternativas: [
      '3 ou mais pessoas, para crimes com pena máxima superior a 2 anos.',
      '4 ou mais pessoas, para infrações cujas penas máximas sejam superiores a 4 anos ou de caráter transnacional.',
      '2 ou mais pessoas armadas.',
      '5 ou mais pessoas, apenas para crimes hediondos.',
    ],
    correta: 1,
    comentario:
      'Art. 1º, § 1º, da Lei 12.850/13: 4 ou mais pessoas + estrutura ordenada/divisão de tarefas + penas máximas > 4 anos ou transnacionais. (Associação criminosa do CP = 3 ou mais).',
  },
  {
    id: 'sim-12-01',
    moduloId: '12',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'De acordo com o Estatuto da Polícia Civil do Ceará (Lei 12.124/1993), a jornada semanal de trabalho do policial civil e o cargo de Chefe da Polícia Civil correspondem, respectivamente, a:',
    alternativas: [
      '30 horas semanais; cargo de livre nomeação entre qualquer bacharel em Direito.',
      '40 horas semanais em regime de tempo integral; cargo privativo de Delegado de Polícia de Carreira.',
      '44 horas semanais; cargo eleito diretamente pelos servidores.',
      '36 horas semanais; cargo ocupado exclusivamente por Oficial da PM.',
    ],
    correta: 1,
    comentario:
      'Arts. 2º e 7º da Lei 12.124/1993 (em linha com o art. 183 da Constituição do CE): 40h semanais em regime de tempo integral e chefia privativa de Delegado de Polícia de Carreira.',
  },
  {
    id: 'sim-12-02',
    moduloId: '12',
    banca: 'Estilo CEV/UECE',
    formato: 'ce',
    enunciado:
      'No Ceará, a apuração disciplinar de servidores da PCCE, PMCE, CBMCE, PEFOCE e Polícia Penal compete à Controladoria Geral de Disciplina (CGD), instituída pela LC 98/2011.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo. A CGD (art. 180-A da Constituição do CE e LC 98/2011) é o órgão disciplinar autônomo de controle dos órgãos de segurança pública estaduais.',
  },
  {
    id: 'sim-13-01',
    moduloId: '13',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Na Criminologia, a diferença entre o total de crimes realmente praticados e aqueles oficialmente registrados pelas autoridades policiais é chamada de:',
    alternativas: [
      'Teoria da anomia.',
      'Cifra negra (ou cifra oculta).',
      'Prevenção terciária.',
      'Vitimização primária.',
    ],
    correta: 1,
    comentario:
      'Cifra negra designa a parcela da criminalidade real que não chega ao conhecimento ou registro oficial do Estado.',
  },
  {
    id: 'sim-13-02',
    moduloId: '13',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'A prevenção terciária do delito volta-se à população em geral por meio de políticas de educação, saúde e emprego para atacar as raízes da criminalidade.',
    alternativas: ['Certo', 'Errado'],
    correta: 1,
    comentario:
      'Errado. Atacar causas estruturais junto à população em geral é prevenção PRIMÁRIA. A prevenção TERCIÁRIA destina-se exclusivamente ao preso/egresso para evitar reincidência.',
  },
  {
    id: 'sim-14-01',
    moduloId: '14',
    banca: 'Estilo CEV/UECE',
    formato: 'mc',
    enunciado:
      'Na Medicina Legal, a lesão produzida por instrumento perfurocortante (como faca ou punhal) denomina-se ferida:',
    alternativas: ['Contusa', 'Incisa', 'Perfuroincisa', 'Punctória'],
    correta: 2,
    comentario:
      'Instrumento cortante → ferida incisa; perfurante → punctória; contundente → contusa; perfurocortante → perfuroincisa.',
  },
  {
    id: 'sim-14-02',
    moduloId: '14',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'Nos tiros a curta distância (queima-roupa), a zona provocada pela impregnação de grãos de pólvora incombusta na pele ao redor do orifício de entrada, que NÃO sai com lavagem, é a:',
    alternativas: [
      'Zona de esfumaçamento (falsa tatuagem).',
      'Zona de tatuagem.',
      'Orla de escoriação.',
      'Sinal de Benassi.',
    ],
    correta: 1,
    comentario:
      'A zona de tatuagem (pólvora incrustada na derme) não sai com água/sabão; já a zona de esfumaçamento (fuligem) é removível por lavagem.',
  },
  {
    id: 'sim-19-01',
    moduloId: '19',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'No Sistema Interamericano de Direitos Humanos, um cidadão brasileiro vítima de violação estatal que já esgotou os recursos internos pode peticionar diretamente:',
    alternativas: [
      'À Corte Interamericana de Direitos Humanos, em São José.',
      'À Comissão Interamericana de Direitos Humanos, em Washington D.C.',
      'Ao Conselho de Segurança da ONU.',
      'Ao Tribunal Penal Internacional, obrigatoriamente.',
    ],
    correta: 1,
    comentario:
      'Indivíduos e ONGs peticionam à Comissão Interamericana (Washington D.C.). Apenas Estados-Partes e a Comissão podem submeter casos à Corte (São José).',
  },
  {
    id: 'sim-19-02',
    moduloId: '19',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'Um tratado internacional sobre direitos humanos aprovado no Congresso Nacional pelo rito comum (sem o quórum de dois turnos e 3/5) ingressa no ordenamento brasileiro com status supralegal.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo (tese firmada pelo STF no RE 466.343). Só equivale a emenda constitucional se aprovado pelo rito do art. 5º, § 3º, da CF.',
  },
  {
    id: 'sim-19-03',
    moduloId: '19',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'Segundo a Lei 13.060/2014 e a Súmula Vinculante 11 do STF, assinale a alternativa CORRETA:',
    alternativas: [
      'É legítimo disparar arma de fogo contra pessoa em fuga desarmada para impedir evasão.',
      'O uso de algemas é obrigatório em toda condução em flagrante.',
      'Algemas só se justificam em resistência, fundado receio de fuga ou perigo à integridade física, mediante justificativa escrita.',
      'As Regras de Mandela permitem confinamento solitário de até 30 dias consecutivos.',
    ],
    correta: 2,
    comentario:
      'SV 11 exige resistência, fundado receio de fuga ou perigo à integridade física própria ou alheia, com justificativa por escrito. A Lei 13.060/14 veda tiro contra fugitivo desarmado sem risco imediato.',
  },
  {
    id: 'sim-20-01',
    moduloId: '20',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'Nos termos da Lei de Execução Penal (Lei 7.210/1984), a inclusão do preso no Regime Disciplinar Diferenciado (RDD):',
    alternativas: [
      'Pode ser aplicada diretamente pelo diretor do presídio por até 30 dias.',
      'Depende de prévio e fundamentado despacho do juiz competente, com duração máxima inicial de até 2 anos.',
      'Aplica-se apenas a condenados definitivos, nunca a presos provisórios.',
      'Prevê visitas semanais com contato físico.',
    ],
    correta: 1,
    comentario:
      'Arts. 52 e 54 da LEP (pós-Pacote Anticrime): RDD só por decisão judicial, duração inicial de até 2 anos, visitas quinzenais sem contato físico, aplicável a provisórios e condenados.',
  },
  {
    id: 'sim-20-02',
    moduloId: '20',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'Na Lei de Execução Penal, o preso em regime aberto pode remir pena tanto pelo trabalho quanto pelo estudo.',
    alternativas: ['Certo', 'Errado'],
    correta: 1,
    comentario:
      'Errado. No regime aberto (e no livramento condicional), cabe remição apenas pelo ESTUDO (art. 126, § 6º). A remição pelo trabalho restringe-se aos regimes fechado e semiaberto.',
  },
  {
    id: 'sim-20-03',
    moduloId: '20',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'Após as alterações da Lei 14.843/2024 na LEP, a saída temporária no regime semiaberto:',
    alternativas: [
      'É autorizada pelo diretor da unidade prisional com escolta.',
      'É vedada aos condenados por crime hediondo ou crime com violência ou grave ameaça contra a pessoa.',
      'Permanece permitida para visitas familiares em feriados para todos os presos do semiaberto.',
      'Pode ser concedida ao preso em regime fechado com bom comportamento.',
    ],
    correta: 1,
    comentario:
      'A Lei 14.843/2024 restringiu a saída temporária (autorizada pelo juiz, sem escolta) à frequência a cursos e a vedou para condenados por crime hediondo ou com violência/grave ameaça contra a pessoa.',
  },
  {
    id: 'sim-21-01',
    moduloId: '21',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'Sobre os prazos do Inquérito Policial Militar (art. 20 do CPPM), assinale a alternativa CORRETA:',
    alternativas: [
      '10 dias se preso; 30 dias se solto.',
      '20 dias se preso; 40 dias se solto, prorrogável este último por mais 20 dias.',
      '15 dias se preso; 30 dias se solto, improrrogáveis.',
      '30 dias se preso; 60 dias se solto.',
    ],
    correta: 1,
    comentario:
      'Art. 20 do CPPM: 20 dias (indiciado preso) e 40 dias + prorrogação de 20 dias (indiciado solto) — diferente dos 10/30 dias do CPP comum.',
  },
  {
    id: 'sim-21-02',
    moduloId: '21',
    banca: 'Estilo Cebraspe',
    formato: 'ce',
    enunciado:
      'No Código Disciplinar dos Militares do Ceará (Lei 13.407/2003), a praça ingressa na corporação no comportamento "Bom", e o Conselho de Justificação destina-se ao julgamento de Oficiais.',
    alternativas: ['Certo', 'Errado'],
    correta: 0,
    comentario:
      'Certo. A praça ingressa no comportamento "Bom"; o Conselho de Justificação é para Oficiais (perda de posto/patente exige decisão do Tribunal) e o Conselho de Disciplina é para Praças.',
  },
  {
    id: 'sim-22-01',
    moduloId: '22',
    banca: 'Estilo FGV',
    formato: 'mc',
    enunciado:
      'De acordo com a Lei 13.022/2014 (Estatuto Geral das Guardas Municipais), sobre os órgãos de controle interno e externo, é CORRETO afirmar que:',
    alternativas: [
      'A Ouvidoria só é obrigatória em municípios com mais de 50 guardas.',
      'A Corregedoria é obrigatória nas guardas com efetivo superior a 50 servidores e em todas as que utilizam arma de fogo; a Ouvidoria é obrigatória qualquer que seja o efetivo.',
      'Ambos os órgãos são facultativos quando a guarda possui porte de arma.',
      'A Guarda Municipal submete-se ao regulamento disciplinar da Polícia Militar.',
    ],
    correta: 1,
    comentario:
      'Art. 13 da Lei 13.022/14: Corregedoria (controle interno) para > 50 servidores ou qualquer guarda armada; Ouvidoria (controle externo) independente qualquer que seja o número de servidores.',
  },
  {
    id: 'sim-22-02',
    moduloId: '22',
    banca: 'Estilo IDECAN',
    formato: 'mc',
    enunciado:
      'Conforme o Código de Trânsito Brasileiro (CTB), qual das alternativas apresenta APENAS medidas administrativas (aplicadas pelo agente na via)?',
    alternativas: [
      'Multa e advertência por escrito.',
      'Retenção do veículo, remoção do veículo e recolhimento da CNH.',
      'Suspensão do direito de dirigir e cassação da CNH.',
      'Frequência obrigatória em curso de reciclagem e multa.',
    ],
    correta: 1,
    comentario:
      'Macete do R/T (art. 269 do CTB): Retenção, Remoção, Recolhimento, Realização de testes e Transbordo são medidas administrativas. Advertência, multa, suspensão, cassação e reciclagem são penalidades (art. 256).',
  },
];
