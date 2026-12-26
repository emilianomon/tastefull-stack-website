<script lang='ts'>
  import { repositoryLinks } from '@self/consts';
  import { AppStore } from '@self/stores';

  import { Phase } from '../phase';
  import { locale as l } from './service.locale';

  const appStore = AppStore.get();
  const details = [
    { id: 'hono', label: 'Hono', value: '5.0.5' },
    { id: 'zod', label: 'Zod', value: '4.6.7' },
    { id: 'kysely', label: 'Kysely', value: '0.29.10' },
    { id: 'postgres', label: 'pg', value: '8.23.1' },
    { id: 'redis', label: 'redis', value: '6.4.0' },
    { id: 'sharp', label: 'sharp', value: '0.35.6' },
  ];

  let locale = $derived(l(appStore.locale));
</script>

<Phase
  action={{ href: repositoryLinks.serviceTemplateUrl, label: locale.actionLabel, newTabNotice: locale.newTabNotice }}
  activities={locale.activities}
  body={locale.body}
  {details}
  detailsLabel={locale.detailsLabel}
  heading={locale.heading}
  id='service'
  order={3}
  tagline={locale.tagline}
/>
