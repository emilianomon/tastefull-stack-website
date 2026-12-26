import type { Locale } from '@self/types';

const enUs = {
  description: 'Skills, agents, rules, and templates for websites, web apps, and services.',
  homeLabel: 'tastefull-stack home',
  licenceNotice: 'Third-party items keep their own license.',
  links: {
    agents: 'Agents',
    foundation: 'Foundation',
    service: 'Service',
    start: 'Start',
    webapp: 'Web app',
    website: 'Website',
  },
  navigationLabel: 'Footer navigation',
  newTabNotice: '(opens in a new tab)',
  repositoryLabel: 'GitHub repository',
  tagline: 'Three templates. One tasteful stack.',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  description: 'Skills, agentes, regras e templates para sites, aplicativos web e serviços.',
  homeLabel: 'Início do tastefull-stack',
  licenceNotice: 'Itens de terceiros mantêm a própria licença.',
  links: {
    agents: 'Agentes',
    foundation: 'Base',
    service: 'Serviço',
    start: 'Começar',
    webapp: 'Aplicativo web',
    website: 'Site',
  },
  navigationLabel: 'Navegação do rodapé',
  newTabNotice: '(abre em uma nova aba)',
  repositoryLabel: 'Repositório no GitHub',
  tagline: 'Três templates. Uma stack de bom gosto.',
};

const esEs: typeof enUs = {
  description: 'Skills, agentes, reglas y plantillas para sitios web, aplicaciones web y servicios.',
  homeLabel: 'Inicio de tastefull-stack',
  licenceNotice: 'Los elementos de terceros conservan su propia licencia.',
  links: {
    agents: 'Agentes',
    foundation: 'Base',
    service: 'Servicio',
    start: 'Empezar',
    webapp: 'Aplicación web',
    website: 'Sitio web',
  },
  navigationLabel: 'Navegación del pie de página',
  newTabNotice: '(se abre en una pestaña nueva)',
  repositoryLabel: 'Repositorio en GitHub',
  tagline: 'Tres plantillas. Un stack con buen gusto.',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
