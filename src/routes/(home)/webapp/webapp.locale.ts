import type { Locale } from '@self/types';

const enUs = {
  actionLabel: 'See the web app template',
  activities: [
    {
      body: 'Protected routes, a command menu, and saved language and theme preferences. Sign-in is mocked.',
      id: 'shell',
      title: 'Application shell',
    },
    {
      body: 'Example screens to manage workspaces and members, with mocked data for the session.',
      id: 'workspaces',
      title: 'Workspaces and members',
    },
    {
      body: 'Orval generates contracts from the OpenAPI document of your service. Axios sends the requests.',
      id: 'contracts',
      title: 'Generated API client',
    },
    {
      body: 'Components read shared state directly. AGENTS.md gives each layer one clear job.',
      id: 'architecture',
      title: 'Propless Architecture',
    },
  ],
  body: 'A Svelte and Vite application that runs without a backend. The example flows use mocked data, so you can replace them when your API is ready.',
  detailsLabel: 'Stack',
  heading: 'Open the app on day one.',
  newTabNotice: '(opens in a new tab)',
  tagline: 'Web app template',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  actionLabel: 'Ver o template de aplicativo web',
  activities: [
    {
      body: 'Rotas protegidas, menu de comandos e preferências de idioma e tema salvas. O login é simulado.',
      id: 'shell',
      title: 'Estrutura do aplicativo',
    },
    {
      body: 'Telas de exemplo para gerenciar workspaces e membros, com dados simulados durante a sessão.',
      id: 'workspaces',
      title: 'Workspaces e membros',
    },
    {
      body: 'O Orval gera os contratos a partir do documento OpenAPI do seu serviço. O Axios envia as requisições.',
      id: 'contracts',
      title: 'Cliente de API gerado',
    },
    {
      body: 'Os componentes leem o estado compartilhado diretamente. O AGENTS.md define uma função clara para cada camada.',
      id: 'architecture',
      title: 'Propless Architecture',
    },
  ],
  body: 'Um aplicativo em Svelte e Vite que roda sem backend. Os fluxos de exemplo usam dados simulados, e você pode substituí-los quando a sua API estiver pronta.',
  detailsLabel: 'Stack',
  heading: 'Abra o app no primeiro dia.',
  newTabNotice: '(abre em uma nova aba)',
  tagline: 'Template de aplicativo web',
};

const esEs: typeof enUs = {
  actionLabel: 'Ver la plantilla de aplicación web',
  activities: [
    {
      body: 'Rutas protegidas, menú de comandos y preferencias de idioma y tema guardadas. El inicio de sesión es simulado.',
      id: 'shell',
      title: 'Estructura de la aplicación',
    },
    {
      body: 'Pantallas de ejemplo para gestionar workspaces y miembros, con datos simulados durante la sesión.',
      id: 'workspaces',
      title: 'Workspaces y miembros',
    },
    {
      body: 'Orval genera los contratos a partir del documento OpenAPI de tu servicio. Axios envía las solicitudes.',
      id: 'contracts',
      title: 'Cliente de API generado',
    },
    {
      body: 'Los componentes leen el estado compartido directamente. AGENTS.md define una función clara para cada capa.',
      id: 'architecture',
      title: 'Propless Architecture',
    },
  ],
  body: 'Una aplicación en Svelte y Vite que funciona sin backend. Los flujos de ejemplo usan datos simulados, y puedes reemplazarlos cuando tu API esté lista.',
  detailsLabel: 'Stack',
  heading: 'Abre la aplicación desde el primer día.',
  newTabNotice: '(se abre en una pestaña nueva)',
  tagline: 'Plantilla de aplicación web',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
