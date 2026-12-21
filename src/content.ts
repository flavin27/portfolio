// Todo o conteúdo do site fica aqui. Para atualizar dados ou projetos, edite só este arquivo.

export type Locale = 'pt' | 'en';
type Text = Record<Locale, string>;
type TextList = Record<Locale, string[]>;

const both = (value: string): Text => ({ pt: value, en: value });

export const profile = {
  name: 'Flavio Jorge',
  site: 'https://flaviojorge.dev',
  email: 'flaviojorge03@gmail.com',
  linkedin: 'https://www.linkedin.com/in/flaviojorgediniz/',
  github: 'https://github.com/flavin27',
  cvFile: '/curriculo-flavio-jorge.pdf',
  role: { pt: 'Desenvolvedor Backend', en: 'Backend Developer' } satisfies Text,
};

export const about: TextList = {
  pt: [
    'Sou desenvolvedor backend, e PHP com Laravel é a minha stack principal. É com ela que trabalho no Caronaê, criando e mantendo APIs REST, modelando bancos SQL e escrevendo testes. Também uso Java por lá, e trabalhei com C# (.NET) no estágio na Netcon Americas.',
    'Gosto de código organizado: camadas bem separadas, módulos que não dependem uns dos outros sem motivo e testes que deixam mudar as coisas sem medo.',
    'Comecei Ciência da Computação na UERJ e me transferi para a UFRJ em 2024. Na UFRJ, fui monitor de Programação 1 e hoje sou bolsista de iniciação científica do CNPq, pesquisando compiladores e tipagem dinâmica com Lua e Go.',
    'Fora do trabalho, meus projetos costumam nascer de alguma curiosidade: já fiz ferramentas para traduzir um jogo de Nintendo DS, usei grafos para estudar as evoluções de Digimon e analisei estatísticas de tênis.',
  ],
  en: [
    'I am a backend developer, and PHP with Laravel is my main stack. It is what I use at Caronaê, building and maintaining REST APIs, modeling SQL databases and writing tests. I also use Java there, and worked with C# (.NET) during my internship at Netcon Americas.',
    'I like well-organized code: clearly separated layers, modules that do not depend on each other without a reason, and tests that let you change things without fear.',
    'I started Computer Science at UERJ and transferred to UFRJ in 2024. At UFRJ I was a teaching assistant for Programming 1, and I am now a CNPq undergraduate research fellow, studying compilers and dynamic typing with Lua and Go.',
    'Outside work, my projects usually start from curiosity: I have built tools to translate a Nintendo DS game, used graphs to study Digimon evolutions and analyzed tennis statistics.',
  ],
};

export const experience: {
  org: string;
  role: Text;
  period: Text;
  points: TextList;
  tech: string[];
}[] = [
  {
    org: 'Caronaê',
    role: { pt: 'Desenvolvedor Backend', en: 'Backend Developer' },
    period: { pt: 'ago 2024 – presente', en: 'Aug 2024 – present' },
    points: {
      pt: [
        'Desenvolvo e mantenho APIs REST e serviços backend em PHP (Laravel) e Java.',
        'Estruturei o backend em camadas de domínio com design patterns e arquitetura limpa, mantendo os módulos desacoplados.',
        'Implementei testes automatizados, modelei bancos SQL e otimizei queries.',
      ],
      en: [
        'Build and maintain REST APIs and backend services in PHP (Laravel) and Java.',
        'Structured the backend into domain layers with design patterns and clean architecture, keeping modules decoupled.',
        'Implemented automated tests, modeled SQL databases and optimized queries.',
      ],
    },
    tech: ['PHP', 'Laravel', 'Java', 'SQL', 'Docker'],
  },
  {
    org: 'CNPq',
    role: { pt: 'Bolsista de Iniciação Científica', en: 'Undergraduate Research Fellow' },
    period: { pt: 'mar 2026 – presente', en: 'Mar 2026 – present' },
    points: {
      pt: [
        'Pesquiso linguagens de programação, compiladores e tipagem dinâmica, com trabalho prático em Lua e Go.',
        'Desenvolvo componentes de compiladores: análise léxica, sintática e semântica.',
      ],
      en: [
        'Research programming languages, compilers and dynamic typing, with hands-on work in Lua and Go.',
        'Develop compiler components: lexical, syntactic and semantic analysis.',
      ],
    },
    tech: ['Go', 'Lua'],
  },
  {
    org: 'UFRJ',
    role: { pt: 'Monitor de Programação 1', en: 'Teaching Assistant, Programming 1' },
    period: { pt: 'mar 2025 – dez 2025', en: 'Mar 2025 – Dec 2025' },
    points: {
      pt: ['Apoiei alunos em programação e lógica, auxiliei em aulas e laboratórios e corrigi exercícios com feedback individual.'],
      en: ['Supported students in programming and logic, assisted in classes and labs, and graded exercises with individual feedback.'],
    },
    tech: [],
  },
  {
    org: 'Netcon Americas',
    role: { pt: 'Estágio em Desenvolvimento Backend', en: 'Backend Development Intern' },
    period: { pt: 'dez 2023 – jul 2024', en: 'Dec 2023 – Jul 2024' },
    points: {
      pt: [
        'Desenvolvi e mantive APIs em PHP (Laravel) e C# (.NET), com bancos SQL e testes unitários.',
        'Apoiei o deploy e a organização de pipelines no Azure DevOps.',
      ],
      en: [
        'Built and maintained APIs in PHP (Laravel) and C# (.NET), with SQL databases and unit tests.',
        'Supported deployment and pipeline organization in Azure DevOps.',
      ],
    },
    tech: ['PHP', 'Laravel', 'C#', '.NET', 'SQL', 'Azure DevOps'],
  },
];

export const projects: {
  name: string;
  description: Text;
  tech: string[];
  repo: string;
  extra?: { label: Text; url: string };
}[] = [
  {
    name: 'music-freshman-report',
    description: {
      pt: 'Extrai dos PDFs os resultados dos vestibulares de música de 2016 a 2026, salva no banco e mostra gráficos de candidatos e aprovação por instrumento. Cada formato de edital tem seu próprio parser. Os parsers, as consultas ao banco e as páginas têm testes automatizados.',
      en: 'Extracts music school entrance exam results from 2016 to 2026 out of PDFs, stores them in a database and charts applicants and acceptance rates by instrument. Each document format has its own parser. The parsers, database queries and pages are covered by automated tests.',
    },
    tech: ['PHP', 'Laravel', 'SQLite', 'PHPUnit', 'Chart.js', 'Tailwind CSS'],
    repo: 'https://github.com/flavin27/music-freshman-report',
  },
  {
    name: 'bandejao-uerj-bot',
    description: {
      pt: 'Bot que coleta o cardápio do restaurante universitário da UERJ e publica no Twitter, agendado com GitHub Actions.',
      en: 'Bot that collects the UERJ university restaurant menu and posts it to Twitter, scheduled with GitHub Actions.',
    },
    tech: ['PHP', 'Laravel', 'MongoDB', 'GitHub Actions'],
    repo: 'https://github.com/flavin27/bandejao-uerj-bot',
  },
  {
    name: '999-tools',
    description: {
      pt: 'Kit para traduzir o jogo 999, de Nintendo DS: extrai os textos da ROM, reinsere a tradução e adiciona letras acentuadas às fontes. Lê e reescreve os formatos binários do jogo, incluindo a compressão de imagens.',
      en: 'Toolkit for translating the Nintendo DS game 999: extracts text from the ROM, reinserts the translation and adds accented letters to the fonts. It reads and rewrites the game’s binary formats, including its image compression.',
    },
    tech: ['C', 'Python', 'Shell'],
    repo: 'https://github.com/flavin27/999-tools',
  },
  {
    name: 'hibike-web-audition',
    description: {
      pt: 'Votação às cegas entre duas performances do anime Hibike! Euphonium: ouça os áudios e escolha o solista. Aceita um voto por navegador e limita requisições.',
      en: 'Blind vote between two performances from the anime Hibike! Euphonium: listen to the audio and pick the soloist. One vote per browser, with rate limiting.',
    },
    tech: ['Python', 'Flask', 'MongoDB'],
    repo: 'https://github.com/flavin27/hibike-web-audition',
    extra: { label: { pt: 'Ver no ar', en: 'Live site' }, url: 'https://www.hibike-web-audition.com/' },
  },
  {
    name: 'digimon-graph-study',
    description: {
      pt: 'Dijkstra do zero para achar o caminho mais barato entre evoluções de Digimon World 1, em um grafo com 61 Digimons.',
      en: 'Dijkstra from scratch to find the cheapest path between evolutions in Digimon World 1, on a graph of 61 Digimon.',
    },
    tech: ['Python'],
    repo: 'https://github.com/flavin27/digimon-graph-study',
    extra: {
      label: { pt: 'Relatório (PDF)', en: 'Report (PDF, Portuguese)' },
      url: 'https://github.com/flavin27/digimon-graph-study/blob/main/trabalho_alg_grafos_dijkstra.pdf',
    },
  },
];

export const articles: {
  title: Text;
  date: Text;
  description: Text;
  links: { label: Text; url: string }[];
}[] = [
  {
    title: {
      pt: 'PCA aplicado a estatísticas de tenistas da ATP',
      en: 'PCA applied to ATP tennis player statistics',
    },
    date: { pt: 'jul 2026', en: 'Jul 2026' },
    description: {
      pt: 'Saque, devolução e pontos de pressão comparados com a pontuação no ranking. Duas componentes explicam 82,74% da variância, e o desempenho sob pressão é o que mais se associa ao ranking.',
      en: 'Serve, return and pressure ratings compared with ranking points. Two components explain 82.74% of the variance, and performance under pressure is the rating most associated with ranking.',
    },
    links: [
      {
        label: { pt: 'Ler (PDF)', en: 'Read (PDF, Portuguese)' },
        url: 'https://github.com/flavin27/atp-pca/blob/main/trabalho_final_cocada.pdf',
      },
      { label: { pt: 'Código', en: 'Code' }, url: 'https://github.com/flavin27/atp-pca' },
    ],
  },
  {
    title: {
      pt: 'Infraestrutura BGP: Estados Unidos e China',
      en: 'BGP infrastructure: United States and China',
    },
    date: { pt: 'jul 2026', en: 'Jul 2026' },
    description: {
      pt: 'Distribuição das organizações com Sistemas Autônomos por país, com dados públicos da CAIDA. São 22.803 registradas nos EUA e 5.855 na China; o Brasil aparece em segundo, com 9.138.',
      en: 'Distribution of organizations with Autonomous Systems by country, using public CAIDA data. The US has 22,803 registered and China 5,855; Brazil ranks second with 9,138.',
    },
    // TODO: quando o PDF do artigo estiver no repositório, adicione o link dele aqui.
    links: [
      { label: { pt: 'Código e gráficos', en: 'Code and charts' }, url: 'https://github.com/flavin27/bgp-analysis' },
    ],
  },
];

export const skills: { label: Text; items: Text }[] = [
  { label: { pt: 'Programação', en: 'Programming' }, items: both('PHP, Java, C#, Go, Python, SQL, C, Lua') },
  {
    label: both('Backend'),
    items: {
      pt: 'Laravel, .NET, APIs REST, POO, arquitetura limpa, design patterns, testes unitários',
      en: 'Laravel, .NET, REST APIs, OOP, clean architecture, design patterns, unit testing',
    },
  },
  {
    label: { pt: 'Dados', en: 'Data' },
    items: { pt: 'SQL, modelagem relacional, otimização de queries', en: 'SQL, relational modeling, query optimization' },
  },
  { label: { pt: 'Ferramentas', en: 'Tools' }, items: both('Docker, Git, Azure DevOps, Linux') },
  {
    label: { pt: 'Idiomas', en: 'Languages' },
    items: { pt: 'Português (nativo), inglês (avançado)', en: 'Portuguese (native), English (advanced)' },
  },
];

export const education: { school: string; degree: Text; period: string }[] = [
  {
    school: 'Universidade Federal do Rio de Janeiro (UFRJ)',
    degree: { pt: 'Bacharelado em Ciência da Computação', en: 'BSc in Computer Science' },
    period: '2024 – 2027',
  },
  {
    school: 'Universidade do Estado do Rio de Janeiro (UERJ)',
    degree: { pt: 'Ciência da Computação (transferido para a UFRJ)', en: 'Computer Science (transferred to UFRJ)' },
    period: '2022 – 2024',
  },
];

export const ui = {
  pt: {
    about: 'Sobre', experience: 'Experiência', projects: 'Projetos', articles: 'Artigos', skills: 'Tecnologias',
    education: 'Formação', code: 'Código', cv: 'Currículo', skip: 'Pular para o conteúdo',
    copy: 'Copiar link', copied: 'Copiado', failed: 'Não foi possível copiar',
    description: 'Desenvolvedor backend em PHP e Laravel, com experiência em Java e C# (.NET). Projetos, experiência e artigos.',
  },
  en: {
    about: 'About', experience: 'Experience', projects: 'Projects', articles: 'Articles', skills: 'Technologies',
    education: 'Education', code: 'Code', cv: 'Résumé (Portuguese)', skip: 'Skip to content',
    copy: 'Copy link', copied: 'Copied', failed: 'Could not copy',
    description: 'Backend developer working with PHP and Laravel, with experience in Java and C# (.NET). Projects, experience and articles.',
  },
} satisfies Record<Locale, Record<string, string>>;
