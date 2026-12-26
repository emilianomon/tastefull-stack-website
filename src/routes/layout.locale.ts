import type { Locale } from '@self/types';

const enUs = {
  closeMenuLabel: 'Close menu',
  homeLabel: 'tastefull-stack home',
  links: {
    agents: 'Agents',
    service: 'Service',
    webapp: 'Web app',
    website: 'Website',
  },
  navigationLabel: 'Main navigation',
  newTabNotice: '(opens in a new tab)',
  openMenuLabel: 'Open menu',
  preferencesLabel: 'Preferences',
  repositoryLabel: 'View on GitHub',
  skipLink: 'Skip to content',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  closeMenuLabel: 'Fechar menu',
  homeLabel: 'Início do tastefull-stack',
  links: {
    agents: 'Agentes',
    service: 'Serviço',
    webapp: 'Aplicativo web',
    website: 'Site',
  },
  navigationLabel: 'Navegação principal',
  newTabNotice: '(abre em uma nova aba)',
  openMenuLabel: 'Abrir menu',
  preferencesLabel: 'Preferências',
  repositoryLabel: 'Ver no GitHub',
  skipLink: 'Ir para o conteúdo',
};

const esEs: typeof enUs = {
  closeMenuLabel: 'Cerrar menú',
  homeLabel: 'Inicio de tastefull-stack',
  links: {
    agents: 'Agentes',
    service: 'Servicio',
    webapp: 'Aplicación web',
    website: 'Sitio web',
  },
  navigationLabel: 'Navegación principal',
  newTabNotice: '(se abre en una pestaña nueva)',
  openMenuLabel: 'Abrir menú',
  preferencesLabel: 'Preferencias',
  repositoryLabel: 'Ver en GitHub',
  skipLink: 'Ir al contenido',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
