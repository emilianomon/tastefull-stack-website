<script lang='ts'>
  import { repositoryLinks } from '@self/consts';
  import { AppStore } from '@self/stores';

  import { Phase } from '../phase';
  import { locale as l } from './webapp.locale';

  const appStore = AppStore.get();
  const details = [
    { id: 'svelte', label: 'Svelte', value: '5.63.0' },
    { id: 'vite', label: 'Vite', value: '8.4.5' },
    { id: 'tailwind', label: 'Tailwind CSS', value: '4.3.5' },
    { id: 'sv-router', label: 'sv-router', value: '0.20.0' },
    { id: 'orval', label: 'Orval', value: '8.55.0' },
    { id: 'zod', label: 'Zod', value: '4.6.7' },
  ];

  let locale = $derived(l(appStore.locale));
</script>

<Phase
  action={{ href: repositoryLinks.webappTemplateUrl, label: locale.actionLabel, newTabNotice: locale.newTabNotice }}
  activities={locale.activities}
  body={locale.body}
  {details}
  detailsLabel={locale.detailsLabel}
  heading={locale.heading}
  id='webapp'
  order={2}
  tagline={locale.tagline}
/>
