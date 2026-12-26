import type { Locale } from '@self/types';

const enUs = {
  body: 'Clone the repository and copy the template that you need, hidden files included. Then follow the README of that template.',
  commandsLabel: 'Commands to start a project',
  externalNotice: '(opens in a new tab)',
  eyebrow: 'Start a project',
  heading: 'Copy a folder. Start the product.',
  viewRepository: 'View on GitHub',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  body: 'Clone o repositório e copie o template de que você precisa, com os arquivos ocultos. Depois, siga o README desse template.',
  commandsLabel: 'Comandos para começar um projeto',
  externalNotice: '(abre em uma nova aba)',
  eyebrow: 'Comece um projeto',
  heading: 'Copie uma pasta. Comece o produto.',
  viewRepository: 'Ver no GitHub',
};

const esEs: typeof enUs = {
  body: 'Clona el repositorio y copia la plantilla que necesitas, incluidos los archivos ocultos. Después, sigue el README de esa plantilla.',
  commandsLabel: 'Comandos para empezar un proyecto',
  externalNotice: '(se abre en una pestaña nueva)',
  eyebrow: 'Empieza un proyecto',
  heading: 'Copia una carpeta. Empieza tu producto.',
  viewRepository: 'Ver en GitHub',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
