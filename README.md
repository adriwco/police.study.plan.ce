# POLÍCIA.CE — Plano de Estudos Multicarreiras do Zero Absoluto

> Plataforma aberta de formação jurídica, exata e técnica para concursos de **segurança pública do Ceará** (**PCCE, Polícia Penal, PMCE e Guardas Municipais**) — estruturada em **23 módulos** e **295 aulas** escritas do zero absoluto, com **seletor de carreira-alvo** (Todas, Núcleo Comum, PCCE, Polícia Penal, PMCE e Guarda Municipal).

**Aplicação online:** [https://adriwco.github.io/police.study.plan.ce/](https://adriwco.github.io/police.study.plan.ce/) · **Plano Diretor:** [GUIA-COMPLETO-PCCE.md](GUIA-COMPLETO-PCCE.md)

| Eixo | Escopo | Métrica |
| :--- | :--- | :--- |
| **Cobertura Curricular** | Nivelamento, Básicas, Jurídico, Direitos Humanos, Específicas por Carreira, Redação e TAF | **23 módulos · 295 aulas** |
| **Trilhas Selecionáveis** | Todas · Núcleo Comum (~80% dos editais) · PCCE · Polícia Penal · PMCE · Guarda Municipal | **6 trilhas de estudo** |
| **Sistema de Retenção** | Revisão espaçada automática pós-conclusão | **R1 (24h) · R2 (7d) · R3 (30d)** |
| **Arquitetura de Interface** | Grade Suíça (`1px`), tríade tipográfica editorial e zero dependências de servidor | **WCAG AA · Offline-First** |

---

## Interface e Sistema Editorial

A interface foi desenhada sobre princípios de **Grade Arquitetural Suíça** e leitura técnica de longa duração, eliminando distrações visuais e priorizando contraste tipográfico, hierarquia normativa e velocidade por teclado.

### 01 · Painel Geral — Temas Papel Editorial (`Light`) e Carbono Obsidiana (`Dark`)

| Tema Papel Editorial (`#F6F5F0` / `#111110`) | Tema Carbono Obsidiana (`#0B0B0C` / `#EDEDEA`) |
| :---: | :---: |
| ![Painel Geral no Tema Papel Editorial](docs/screenshots/01-painel-editorial.png) | ![Painel Geral no Tema Carbono Obsidiana](docs/screenshots/02-painel-obsidian.png) |
| *Grade Suíça com métricas de cobertura por bloco, matriz de constância de 28 dias, cronômetro de sessão, fila de retenção e luz de projetor do modo Cinema.* | *Modo noturno de carbono neutro sem brilho artificial, calibrado para sessões noturnas prolongadas.* |

### 02 · Leitura Normativa (`§ 01..§ 10`), Autoavaliação e Caderno de Estudos

| Leitura Guiada e Sumário Lateral Fixo | Questões Comentadas e Caderno com Comandos `/` |
| :---: | :---: |
| ![Leitura de Aula Editorial](docs/screenshots/03-aula-editorial.png) | ![Caderno de Questões e Bloco de Notas](docs/screenshots/04-questoes-e-caderno.png) |
| *Seções numeradas (`§ 01`), transcrição de lei em serifada editorial (`Newsreader`) e sumário sincronizado via `IntersectionObserver`.* | *Autoavaliação por questão (`Acertei` / `Revisar depois`) integrada à fila de revisão e bloco de notas com atalhos `/lei`, `/resumo` e `/pegadinha`.* |

### 03 · Matriz do Edital Verticalizado e Busca Global (`Ctrl+K`)

| Edital Verticalizado com Ciclos `R1 · R2 · R3` | Paleta de Comandos e Busca Instantânea (`Ctrl+K`) |
| :---: | :---: |
| ![Matriz do Edital Verticalizado](docs/screenshots/05-edital-verticalizado.png) | ![Busca Global Instantânea Ctrl+K](docs/screenshots/06-busca-ctrl-k.png) |
| *Controle individual das 272 aulas e dos 3 ciclos de repetição espaçada (`24h`, `7d`, `30d`) filtrado por bloco da prova.* | *Pesquisa em tempo real sobre títulos de aulas, módulos, anotações pessoais do caderno e ações rápidas.* |

---

## Arquitetura do Edital e Distribuição de Carga

![Matriz de Distribuição do Edital e Carga Didática](docs/charts/edital-distribuicao.svg)

### Fluxo de Aprendizagem Ativa e Retenção Espaçada

![Arquitetura Pedagógica e Ciclo de Retenção](docs/charts/fluxo-estudo-retencao.svg)

### Encadeamento Pedagógico dos Módulos (Ordem de Dependência)

```mermaid
flowchart LR
  subgraph E0["EIXO 0 · NIVELAMENTO (21 aulas)"]
    M00["Mód. 00\nMétodo (2)"] --> M01["Mód. 01\nAlfabetização Jurídica (12)"]
    M00 --> M02["Mód. 02\nMatemática do Zero (7)"]
  end

  subgraph E1["EIXO 1 · BÁSICAS · 30q (58 aulas)"]
    M03["Mód. 03\nRac. Lógico (15)"]
    M04["Mód. 04\nPortuguês (24)"]
    M05["Mód. 05\nInformática (19)"]
  end

  subgraph E2["EIXO 2 · JURÍDICO · 50q (151 aulas)"]
    M06["Mód. 06\nConstitucional (29)"] --> M07["Mód. 07\nAdministrativo (24)"]
    M06 --> M08["Mód. 08\nPenal Geral (27)"] --> M09["Mód. 09\nPenal Especial (16)"]
    M08 --> M10["Mód. 10\nProc. Penal (23)"]
    M09 --> M11["Mód. 11\nLeg. Especial (20)"]
    M07 --> M12["Mód. 12\nLeg. Estadual CE (12)"]
  end

  subgraph E3["EIXO 3 · ESPECÍFICAS · 20q (35 aulas)"]
    M13["Mód. 13\nCriminologia (9)"]
    M14["Mód. 14\nMedicina Legal (11)"]
    M15["Mód. 15\nContabilidade (7)"]
    M16["Mód. 16\nEstatística (8)"]
  end

  subgraph E4["EIXO 4 · FINAL (7 aulas)"]
    M17["Mód. 17\nRedação 30 pts (4)"] --> M18["Mód. 18\nSimulados & TAF (3)"]
  end

  M01 --> M06
  M02 --> M03
  M03 --> M16
  M02 --> M15
  M08 --> M13
  M10 --> M14
  M12 --> M17
```

### Densidade de Aulas por Módulo (`00` a `18` · Total: 272 Aulas)

```mermaid
xychart-beta
  title "Distribuição das 272 Aulas pelos 19 Módulos"
  x-axis ["M00", "M01", "M02", "M03", "M04", "M05", "M06", "M07", "M08", "M09", "M10", "M11", "M12", "M13", "M14", "M15", "M16", "M17", "M18"]
  y-axis "Quantidade de Aulas" 0 --> 32
  bar [2, 12, 7, 15, 24, 19, 29, 24, 27, 16, 23, 20, 12, 9, 11, 7, 8, 4, 3]
```

---

## Matriz Curricular Completa

Cada uma das **272 aulas** segue rigorosamente uma estrutura em **9 seções padronizadas**:
1. **Por que isso importa** — situação concreta da atividade policial.
2. **Explicação do zero** — conceito construído sem jargão prévio.
3. **Palavras novas** — glossário técnico da aula.
4. **O que diz a lei** — dispositivo normativo transcrito e traduzido linha por linha.
5. **Exemplos** — aplicação em casos reais.
6. **Não confunda** — quadro comparativo entre institutos próximos.
7. **Como cai na prova** — padrão de cobrança da banca CEV/UECE.
8. **Resumo** — síntese enxuta para revisão rápida.
9. **Teste-se** — questões inéditas e de concurso com gabarito comentado e autoavaliação.

| Mód. | Disciplina | Bloco do Edital | Aulas | Peso na Prova |
| :---: | :--- | :--- | :---: | :--- |
| `00` | Comece aqui: método e funcionamento | Nivelamento & Base | 02 | Método obrigatório |
| `01` | Alfabetização Jurídica | Nivelamento & Base | 12 | Base do Direito |
| `02` | Matemática do Zero | Nivelamento & Base | 07 | Base de Exatas |
| `03` | Raciocínio Lógico | Conhecimentos Básicos | 15 | 10 questões (10%) |
| `04` | Língua Portuguesa | Conhecimentos Básicos | 24 | 10 questões (10%) |
| `05` | Informática | Conhecimentos Básicos | 19 | 10 questões (10%) |
| `06` | Direito Constitucional | Bloco Jurídico | 29 | 08 questões (8%) |
| `07` | Direito Administrativo | Bloco Jurídico | 24 | 08 questões (8%) |
| `08` | Direito Penal — Parte Geral | Bloco Jurídico | 27 | 08 questões (8%) |
| `09` | Direito Penal — Parte Especial | Bloco Jurídico | 16 | 08 questões (8%) |
| `10` | Direito Processual Penal | Bloco Jurídico | 23 | 08 questões (8%) |
| `11` | Legislação Penal e Processual Especial | Bloco Jurídico | 20 | 08 questões (8%) |
| `12` | Legislação Estadual (Estatuto PCCE e CE) | Bloco Jurídico | 12 | **10 questões (10% · Maior peso)** |
| `13` | Criminologia | Específicas Técnicas | 09 | 05 questões (5%) |
| `14` | Medicina Legal | Específicas Técnicas | 11 | 05 questões (5%) |
| `15` | Contabilidade Geral | Específicas Técnicas | 07 | 05 questões (5%) |
| `16` | Estatística | Específicas Técnicas | 08 | 05 questões (5%) |
| `17` | Redação Discursiva | Redação & Reta Final | 04 | Discursiva · Núcleo Comum |
| `18` | Reta Final, Simulados e TAF | Redação & Reta Final | 03 | Simulados + testes físicos |
| `19` | Direitos Humanos | Bloco Jurídico | 06 | **Núcleo · PM / PP / GM / PF** |
| `20` | Lei de Execução Penal (LEP) | Específicas por Carreira | 06 | **Polícia Penal CE (Lei 7.210/84)** |
| `21` | Direito e Legislação Militar (PMCE) | Específicas por Carreira | 06 | **PMCE · CPM / CPPM / Leis CE** |
| `22` | Estatuto das Guardas e Trânsito (GM) | Específicas por Carreira | 05 | **Guardas Municipais · Lei 13.022 + CTB** |
| **Total** | **23 Módulos** | **6 Trilhas** | **295** | **Núcleo Comum + PCCE + PPCE + PMCE + GM** |

---

## Engenharia Front-End e Pilares Técnicos

- **Stack:** React 18 + TypeScript (estrito) + Vite 5, React Router (rotas em `#/` compatíveis com GitHub Pages), Tailwind CSS sobre os tokens do sistema editorial, `marked` para as aulas e Vitest + Testing Library nos testes. Qualidade garantida por ESLint, Prettier, Husky, lint-staged e commitlint.
- **Direção de cena (camada cinematográfica):**
  - Corte entre telas com *View Transitions API*: o título da aula na trilha ou em "Continuar leitura" se transforma no H1 da aula (*match cut*); a troca de tema abre em íris a partir do botão.
  - Abertura do painel com revelação tipográfica por máscara, contagem dos indicadores e matriz de constância acendendo em sequência (somente na primeira visita da sessão).
  - Barra de leitura e entrada das seções `§` guiadas pela rolagem (`animation-timeline`), com *fallback* para navegadores sem suporte.
  - Modo Foco em "sala escura" (faixas de cinema e vinheta) e granulação de filme sutil no tema escuro. Tudo desligado com `prefers-reduced-motion`.
  - Modo **Cinema** (botão no cabeçalho, ligado por padrão): rolagem suave com Lenis, cenas guiadas pela rolagem com GSAP ScrollTrigger (painel em recuo, módulos entrando em perspectiva, citações de lei e questões surgindo na aula), luz de projetor em WebGL no destaque do painel e som sintetizado opcional (botão **Som**, desligado por padrão).
- **Tipografia Tripartida:**
  - `Newsreader` (serifada editorial para subtítulos em itálico e dispositivos de lei seca em `blockquote`).
  - `Plus Jakarta Sans` + `Inter` (estrutura Neo-Grotesca com largura de linha travada em `66ch` para conforto ocular).
  - `JetBrains Mono` (`tabular-nums` para contadores, cronômetro, índices `§ 01` e códigos de módulo).
- **Acessibilidade (`a11y`):**
  - Landmarks semânticos (`header`, `nav`, `main`, `aside`, `article`), link de salto rápido (*Pular para o conteúdo principal*), atributos `aria-live`, `aria-expanded`, `aria-current="page"` e `aria-pressed`.
  - Navegação integral por teclado: `Ctrl+K` ou `/` (busca global), `F` (modo foco), `↑` `↓` e `Enter` (resultados da busca), `Esc` (fechar janelas e o menu lateral).
  - Suporte a `prefers-reduced-motion: reduce`, 4 escalas de fonte (`Aa`) e estilo dedicado de impressão (`@media print`).
- **Performance e Resiliência:**
  - Cada aula vira um *chunk* próprio no build (`import.meta.glob`), com cache em memória do conteúdo renderizado e *prefetch* automático da próxima aula via `requestIdleCallback`.
  - Persistência 100% local (`localStorage`) retrocompatível (`pcce.feitas`, `pcce.abertos`, `pcce.ultima`, `pcce.nota.<id>`, `pcce.dias`, `pcce.revisoes`, `pcce.questoes`, `pcce.favoritos`, `pcce.pomoStats`, `pcce.tema`, `pcce.escalaFonte`, `pcce.cinema`, `pcce.somCinema`) com exportação e restauração em `.json` e `.md`.
- **Segurança Web:**
  - Política de Segurança de Conteúdo (`Content-Security-Policy`) declarada e sanitização de DOM pós-renderização Markdown contra injeção de scripts ou atributos `on*`.

---

## Estrutura de Diretórios

```text
.
├── .github/workflows/          deploy no GitHub Pages (lint, testes e build a cada push na main)
├── index.html                  ponto de entrada do Vite (SEO, CSP e JSON-LD)
├── GUIA-COMPLETO-PCCE.md       plano diretor completo (edital, ciclos, TAF e bibliografia)
├── aulas/
│   ├── trilha.json             índice estruturado dos 19 módulos e 272 aulas
│   └── 00-comece-aqui/ ... 18  272 arquivos Markdown (.md) organizados por módulo
├── public/                     favicon e manifesto Web App (PWA)
├── src/
│   ├── main.tsx · App.tsx      inicialização, provedores e rotas
│   ├── config/ constants/      configuração do roteador, metadados do edital, chaves e atalhos
│   ├── contexts/               estudo, preferências, cronômetro, avisos e janelas
│   ├── hooks/                  navegação cinematográfica, rolagem suave, atalhos, leitura e sumário
│   ├── modules/study/
│   │   ├── layout/             estrutura com cabeçalho, trilha lateral e conteúdo
│   │   ├── components/         cabeçalho, trilha, busca Ctrl+K, backup, aula, caderno, sumário, luz WebGL
│   │   ├── scenes/             cenas guiadas pela rolagem (GSAP ScrollTrigger) do painel e da aula
│   │   └── screens/            Painel, Aula, Edital, Revisões, Caderno e Guia
│   ├── service/                catálogo da trilha e carregamento das aulas
│   ├── styles/                 sistema Swiss Editorial e camada cinematográfica
│   ├── types/ utils/           tipos, datas, métricas, sanitização e exportação
│   └── index.css               Tailwind + estilos do projeto
├── tests/                      testes unitários e de integração (Vitest)
├── docs/
│   ├── charts/                 infográficos vetoriais (.svg) da matriz do edital e retenção
│   └── screenshots/            capturas de tela em alta definição da interface
└── scripts/
    └── atualizar_trilha.py     utilitário para regenerar aulas/trilha.json ao criar novas aulas
```

## Como Executar Localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Acesse o endereço exibido pelo Vite (por padrão `http://localhost:5173`).

| Comando | Descrição |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento com recarga instantânea |
| `npm run build` | verificação de tipos e build de produção em `dist/` |
| `npm run preview` | serve o build de produção localmente |
| `npm run lint` | ESLint sem avisos tolerados |
| `npm test` | suíte de testes (Vitest) |

Para adicionar uma nova aula, crie o arquivo `.md` dentro da pasta do respectivo módulo em `aulas/<modulo>/` e atualize o índice:

```bash
python3 scripts/atualizar_trilha.py
```

A publicação no GitHub Pages é feita pelo fluxo `.github/workflows/deploy.yml` a cada push na `main` (lint, testes e build).

---

## Aviso Legal

Material didático independente e gratuito voltado à preparação de candidatos. Consulte sempre a legislação atualizada no Portal do Planalto/ALECE e o edital oficial vigente publicado pela PCCE e pela banca organizadora.
