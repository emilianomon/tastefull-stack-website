<script lang='ts'>
  import { repositoryLinks } from '@self/consts';
  import { AppStore } from '@self/stores';

  import { Phase } from '../phase';
  import { locale as l } from './website.locale';

  const appStore = AppStore.get();
  const details = [
    { id: 'sveltekit', label: 'SvelteKit', value: '3.7.0' },
    { id: 'svelte', label: 'Svelte', value: '5.63.0' },
    { id: 'vite', label: 'Vite', value: '8.4.5' },
    { id: 'tailwind', label: 'Tailwind CSS', value: '4.3.5' },
    { id: 'adapter-node', label: 'adapter-node', value: '6.0.8' },
  ];

  let locale = $derived(l(appStore.locale));
</script>

<Phase
  action={{ href: repositoryLinks.websiteTemplateUrl, label: locale.actionLabel, newTabNotice: locale.newTabNotice }}
  activities={locale.activities}
  body={locale.body}
  {details}
  detailsLabel={locale.detailsLabel}
  heading={locale.heading}
  id='website'
  order={1}
  tagline={locale.tagline}
/>
