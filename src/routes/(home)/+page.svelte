<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { SeoHead } from '@self/components/seo-head';
  import { repositoryLinks, seo } from '@self/consts';
  import { AppStore } from '@self/stores';

  import { page } from '$app/state';

  import { Agents } from './agents';
  import { Foundation } from './foundation';
  import { Hero } from './hero';
  import { locale as l } from './page.locale';
  import { Service } from './service';
  import { Start } from './start';
  import { Webapp } from './webapp';
  import { Website } from './website';

  const appStore = AppStore.get();

  let locale = $derived(l(appStore.locale));
  let structuredData = $derived([
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      description: locale.description,
      name: seo.siteName,
      url: `${page.url.origin}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      codeRepository: repositoryLinks.url,
      description: locale.description,
      name: seo.siteName,
      programmingLanguage: 'TypeScript',
    },
  ]);
</script>

<SeoHead
  canonicalPath='/'
  description={locale.description}
  {structuredData}
  title={locale.title}
/>

<Hero />
<Foundation />
<div class={styles.phases}>
  <div class={styles.phaseStack}>
    <Website />
    <Webapp />
    <Service />
    <Agents />
  </div>
</div>
<Start />

<script lang='ts' module>
  const styles = {
    phaseStack: ctw`
      mx-auto flex max-w-6xl flex-col px-6
    `,
    phases: ctw`
      border-y bg-muted/50 pt-18 pb-24 lg:pt-26 lg:pb-32 dark:bg-transparent
    `,
  } satisfies CtwStyles;
</script>
