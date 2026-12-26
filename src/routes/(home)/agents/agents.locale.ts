import type { Locale } from '@self/types';

const enUs = {
  actionLabel: 'See the repository',
  activities: [
    {
      body: 'AGENTS.md defines the ownership, style, and review rules of each template.',
      id: 'rules',
      title: 'Written rules',
    },
    {
      body: 'They look for bugs, broken rules, and translation errors. They report findings and do not edit files.',
      id: 'review',
      title: 'Review agents',
    },
    {
      body: 'The website and web app templates plan with superplan, which waits for your approval. All three include a pull request skill.',
      id: 'skills',
      title: 'Skills for the routine',
    },
    {
      body: 'The website template includes motionsites-web-builder, a skill by MotionSites, with its source and license.',
      id: 'design',
      title: 'Design skill for websites',
    },
  ],
  body: 'Each template carries its own instructions for Claude and Codex. Copy the folder, and the rules, the review agents, and the skills come with it.',
  detailsLabel: 'Works with',
  heading: 'Give your agents the rules.',
  newTabNotice: '(opens in a new tab)',
  tagline: 'Agents and skills',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  actionLabel: 'Ver o repositório',
  activities: [
    {
      body: 'O AGENTS.md define as regras de responsabilidade, estilo e revisão de cada template.',
      id: 'rules',
      title: 'Regras por escrito',
    },
    {
      body: 'Eles procuram bugs, regras quebradas e erros de tradução. Relatam o que encontram e não editam arquivos.',
      id: 'review',
      title: 'Agentes de revisão',
    },
    {
      body: 'Os templates de site e de aplicativo web planejam com a superplan, que espera a sua aprovação. Os três incluem uma skill de pull request.',
      id: 'skills',
      title: 'Skills para a rotina',
    },
    {
      body: 'O template de site inclui a motionsites-web-builder, uma skill da MotionSites, com a fonte e a licença.',
      id: 'design',
      title: 'Skill de design para sites',
    },
  ],
  body: 'Cada template traz as próprias instruções para Claude e Codex. Copie a pasta, e as regras, os agentes de revisão e as skills vão junto.',
  detailsLabel: 'Funciona com',
  heading: 'Dê as regras aos seus agentes.',
  newTabNotice: '(abre em uma nova aba)',
  tagline: 'Agentes e skills',
};

const esEs: typeof enUs = {
  actionLabel: 'Ver el repositorio',
  activities: [
    {
      body: 'AGENTS.md define las reglas de responsabilidad, estilo y revisión de cada plantilla.',
      id: 'rules',
      title: 'Reglas por escrito',
    },
    {
      body: 'Buscan errores, reglas incumplidas y fallos de traducción. Informan de lo que encuentran y no editan archivos.',
      id: 'review',
      title: 'Agentes de revisión',
    },
    {
      body: 'Las plantillas de sitio web y de aplicación web planifican con superplan, que espera tu aprobación. Las tres incluyen una skill de pull request.',
      id: 'skills',
      title: 'Skills para la rutina',
    },
    {
      body: 'La plantilla de sitio web incluye motionsites-web-builder, una skill de MotionSites, con su fuente y su licencia.',
      id: 'design',
      title: 'Skill de diseño para sitios web',
    },
  ],
  body: 'Cada plantilla trae sus propias instrucciones para Claude y Codex. Copia la carpeta, y las reglas, los agentes de revisión y las skills van con ella.',
  detailsLabel: 'Funciona con',
  heading: 'Dales las reglas a tus agentes.',
  newTabNotice: '(se abre en una pestaña nueva)',
  tagline: 'Agentes y skills',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
