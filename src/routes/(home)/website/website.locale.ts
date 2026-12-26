import type { Locale } from '@self/types';

const enUs = {
  actionLabel: 'See the website template',
  activities: [
    {
      body: 'Every page works during SSR and runs on Node.js through adapter-node.',
      id: 'ssr',
      title: 'Server-side rendering',
    },
    {
      body: 'English, Brazilian Portuguese, and Spanish on the same URLs, with light and dark themes saved in cookies.',
      id: 'languages',
      title: 'Three languages, two themes',
    },
    {
      body: 'Page metadata, structured data, a sitemap, and robots.txt are already there.',
      id: 'discovery',
      title: 'Search and sharing',
    },
    {
      body: 'Install the packages and start. The website template needs no environment file.',
      id: 'structure',
      title: 'No environment file',
    },
  ],
  body: 'A SvelteKit foundation for product and company websites. Pages render on the server, and the copy lives beside the section that shows it.',
  detailsLabel: 'Stack',
  heading: 'Ship the website first.',
  newTabNotice: '(opens in a new tab)',
  tagline: 'Website template',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  actionLabel: 'Ver o template de site',
  activities: [
    {
      body: 'Todas as páginas funcionam com SSR e rodam no Node.js com o adapter-node.',
      id: 'ssr',
      title: 'Renderização no servidor',
    },
    {
      body: 'Inglês, português do Brasil e espanhol nas mesmas URLs, com temas claro e escuro salvos em cookies.',
      id: 'languages',
      title: 'Três idiomas, dois temas',
    },
    {
      body: 'Metadados das páginas, dados estruturados, sitemap e robots.txt já estão prontos.',
      id: 'discovery',
      title: 'Busca e compartilhamento',
    },
    {
      body: 'Instale os pacotes e comece. O template de site não precisa de arquivo de ambiente.',
      id: 'structure',
      title: 'Sem arquivo de ambiente',
    },
  ],
  body: 'Uma base em SvelteKit para sites de produtos e empresas. As páginas são renderizadas no servidor, e os textos ficam ao lado da seção que os exibe.',
  detailsLabel: 'Stack',
  heading: 'Publique o site primeiro.',
  newTabNotice: '(abre em uma nova aba)',
  tagline: 'Template de site',
};

const esEs: typeof enUs = {
  actionLabel: 'Ver la plantilla de sitio web',
  activities: [
    {
      body: 'Todas las páginas funcionan con SSR y se ejecutan en Node.js con adapter-node.',
      id: 'ssr',
      title: 'Renderizado en el servidor',
    },
    {
      body: 'Inglés, portugués de Brasil y español en las mismas URL, con temas claro y oscuro guardados en cookies.',
      id: 'languages',
      title: 'Tres idiomas, dos temas',
    },
    {
      body: 'Los metadatos de las páginas, los datos estructurados, el sitemap y robots.txt ya están listos.',
      id: 'discovery',
      title: 'Búsqueda y redes sociales',
    },
    {
      body: 'Instala los paquetes y empieza. La plantilla de sitio web no necesita archivo de entorno.',
      id: 'structure',
      title: 'Sin archivo de entorno',
    },
  ],
  body: 'Una base en SvelteKit para sitios web de productos y empresas. Las páginas se renderizan en el servidor y los textos están junto a la sección que los muestra.',
  detailsLabel: 'Stack',
  heading: 'Publica primero el sitio web.',
  newTabNotice: '(se abre en una pestaña nueva)',
  tagline: 'Plantilla de sitio web',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
