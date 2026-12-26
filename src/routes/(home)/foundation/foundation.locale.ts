import type { Locale } from '@self/types';

const enUs = {
  body: 'Every new product starts with the same decisions: the stack, the rules, the checks, and the deployment files. tastefull-stack keeps them in one place, so you can start with the product.',
  facts: [
    {
      body: 'Each template keeps its own AGENTS.md, review agents, and skills.',
      id: 'instructions',
      title: 'Instructions included',
    },
    {
      body: 'Every package.json uses exact versions. All templates use Node.js 24.18.0 and pnpm 11.12.0.',
      id: 'versions',
      title: 'Pinned versions',
    },
    {
      body: 'Each template has a GitHub Actions workflow that runs the lint and type checks.',
      id: 'checks',
      title: 'Checks in CI',
    },
    {
      body: 'Each template has a Dockerfile and Fly.io files for staging and production.',
      id: 'delivery',
      title: 'Deployment files',
    },
  ],
  heading: 'The setup is the part you repeat.',
  tagline: 'Foundation',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  body: 'Todo produto novo começa com as mesmas decisões: a stack, as regras, as verificações e os arquivos de deploy. O tastefull-stack guarda tudo em um só lugar, para você começar pelo produto.',
  facts: [
    {
      body: 'Cada template mantém o próprio AGENTS.md, os agentes de revisão e as skills.',
      id: 'instructions',
      title: 'Instruções incluídas',
    },
    {
      body: 'Cada package.json usa versões exatas. Todos os templates usam Node.js 24.18.0 e pnpm 11.12.0.',
      id: 'versions',
      title: 'Versões fixas',
    },
    {
      body: 'Cada template tem um workflow do GitHub Actions que executa o lint e a verificação de tipos.',
      id: 'checks',
      title: 'Verificações no CI',
    },
    {
      body: 'Cada template tem um Dockerfile e arquivos do Fly.io para staging e produção.',
      id: 'delivery',
      title: 'Arquivos de deploy',
    },
  ],
  heading: 'A configuração é a parte que se repete.',
  tagline: 'Base',
};

const esEs: typeof enUs = {
  body: 'Cada producto nuevo empieza con las mismas decisiones: el stack, las reglas, las comprobaciones y los archivos de despliegue. tastefull-stack las reúne en un solo lugar, para que empieces por el producto.',
  facts: [
    {
      body: 'Cada plantilla mantiene su propio AGENTS.md, sus agentes de revisión y sus skills.',
      id: 'instructions',
      title: 'Instrucciones incluidas',
    },
    {
      body: 'Cada package.json usa versiones exactas. Todas las plantillas usan Node.js 24.18.0 y pnpm 11.12.0.',
      id: 'versions',
      title: 'Versiones fijas',
    },
    {
      body: 'Cada plantilla tiene un workflow de GitHub Actions que ejecuta el lint y la comprobación de tipos.',
      id: 'checks',
      title: 'Comprobaciones en CI',
    },
    {
      body: 'Cada plantilla tiene un Dockerfile y archivos de Fly.io para staging y producción.',
      id: 'delivery',
      title: 'Archivos de despliegue',
    },
  ],
  heading: 'La configuración es la parte que se repite.',
  tagline: 'Base',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
