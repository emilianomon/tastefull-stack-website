<script lang='ts'>
  import { repositoryLinks } from '@self/consts';
  import { AppStore } from '@self/stores';

  import { Phase } from '../phase';
  import { locale as l } from './agents.locale';

  const appStore = AppStore.get();
  const details = [
    { id: 'claude', label: 'Claude', value: '.claude/' },
    { id: 'codex', label: 'Codex', value: '.codex/' },
  ];

  let locale = $derived(l(appStore.locale));
</script>

<Phase
  action={{ href: repositoryLinks.url, label: locale.actionLabel, newTabNotice: locale.newTabNotice }}
  activities={locale.activities}
  body={locale.body}
  {details}
  detailsLabel={locale.detailsLabel}
  heading={locale.heading}
  id='agents'
  order={4}
  tagline={locale.tagline}
/>
