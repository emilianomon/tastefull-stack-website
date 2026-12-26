import type { Locale } from '@self/types';

const enUs = {
  actionLabel: 'See the service template',
  activities: [
    {
      body: 'A one-hour authentication token becomes a 30-day access token. In production, Mailgun sends the link to existing users.',
      id: 'users',
      title: 'Sign-in by link',
    },
    {
      body: 'Owners, admins, and permission profiles control what each member can do.',
      id: 'permissions',
      title: 'Workspaces and permissions',
    },
    {
      body: 'Zod validates the requests. Outside production, the service publishes OpenAPI and Swagger UI.',
      id: 'contracts',
      title: 'OpenAPI contract',
    },
    {
      body: 'PostgreSQL through Kysely, a Redis cache, raw SQL migrations, and S3-compatible storage.',
      id: 'data',
      title: 'Data and files',
    },
  ],
  body: 'A Hono service on Node.js with accounts, workspaces, and permissions. The API contract, the storage, and the email delivery already have a place.',
  detailsLabel: 'Stack',
  heading: 'Bring the backend with you.',
  newTabNotice: '(opens in a new tab)',
  tagline: 'Service template',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  actionLabel: 'Ver o template de serviço',
  activities: [
    {
      body: 'Um token de autenticação de uma hora vira um token de acesso de 30 dias. Em produção, o Mailgun envia o link aos usuários existentes.',
      id: 'users',
      title: 'Login por link',
    },
    {
      body: 'Proprietários, administradores e perfis de permissão controlam o que cada membro pode fazer.',
      id: 'permissions',
      title: 'Workspaces e permissões',
    },
    {
      body: 'O Zod valida as requisições. Fora de produção, o serviço publica o OpenAPI e o Swagger UI.',
      id: 'contracts',
      title: 'Contrato OpenAPI',
    },
    {
      body: 'PostgreSQL com Kysely, cache em Redis, migrações em SQL puro e armazenamento compatível com S3.',
      id: 'data',
      title: 'Dados e arquivos',
    },
  ],
  body: 'Um serviço em Hono no Node.js com contas, workspaces e permissões. O contrato da API, o armazenamento e o envio de e-mails já têm o seu lugar.',
  detailsLabel: 'Stack',
  heading: 'Traga o backend junto.',
  newTabNotice: '(abre em uma nova aba)',
  tagline: 'Template de serviço',
};

const esEs: typeof enUs = {
  actionLabel: 'Ver la plantilla de servicio',
  activities: [
    {
      body: 'Un token de autenticación de una hora se convierte en un token de acceso de 30 días. En producción, Mailgun envía el enlace a los usuarios existentes.',
      id: 'users',
      title: 'Inicio de sesión por enlace',
    },
    {
      body: 'Propietarios, administradores y perfiles de permisos controlan lo que puede hacer cada miembro.',
      id: 'permissions',
      title: 'Workspaces y permisos',
    },
    {
      body: 'Zod valida las solicitudes. Fuera de producción, el servicio publica OpenAPI y Swagger UI.',
      id: 'contracts',
      title: 'Contrato OpenAPI',
    },
    {
      body: 'PostgreSQL con Kysely, caché en Redis, migraciones en SQL puro y almacenamiento compatible con S3.',
      id: 'data',
      title: 'Datos y archivos',
    },
  ],
  body: 'Un servicio en Hono sobre Node.js con cuentas, workspaces y permisos. El contrato de la API, el almacenamiento y el envío de correos ya tienen su lugar.',
  detailsLabel: 'Stack',
  heading: 'Trae también el backend.',
  newTabNotice: '(se abre en una pestaña nueva)',
  tagline: 'Plantilla de servicio',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
