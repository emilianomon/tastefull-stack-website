<script lang='ts'>
  import './layout.css';

  import { ctw, type CtwStyles } from '@packages/ctw';
  import favicon from '@self/assets/favicon.svg';
  import tastefullStackLogo from '@self/assets/tastefull-stack-logo.svg';
  import { LanguageSelector } from '@self/components/language-selector';
  import { Nav } from '@self/components/nav';
  import { ThemeSwitch } from '@self/components/theme-switch';
  import { repositoryLinks, routes } from '@self/consts';
  import { AppStore } from '@self/stores';
  import type { Snippet } from 'svelte';
  import { untrack } from 'svelte';

  import { onNavigate } from '$app/navigation';
  import { resolve } from '$app/paths';

  import type { LayoutData } from './$types';
  import { Footer } from './footer';
  import { locale as l } from './layout.locale';

  type Props = {
    children: Snippet;
    data: LayoutData;
  };

  let { children, data }: Props = $props();
  const appStore = AppStore.initialize(untrack(() => data.preferences));

  let locale = $derived(l(appStore.locale));
  let links = $derived([
    { href: resolve(routes.website), id: 'website', label: locale.links.website },
    { href: resolve(routes.webapp), id: 'webapp', label: locale.links.webapp },
    { href: resolve(routes.service), id: 'service', label: locale.links.service },
    { href: resolve(routes.agents), id: 'agents', label: locale.links.agents },
  ]);

  $effect(() => {
    const { preferences } = data;

    untrack(() => {
      appStore.set(preferences);
    });
  });

  onNavigate((navigation) => {
    if(!document.startViewTransition || !navigation.to?.route.id) {
      return;
    }

    if(navigation.from?.url.pathname === navigation.to.url.pathname &&
      navigation.from.url.search === navigation.to.url.search) {
      return;
    }

    return new Promise<void>((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<svelte:head><link rel='icon' href={favicon} /></svelte:head>

{#snippet preferences(portalContainer: HTMLElement | undefined)}
  <div class={styles.preferences}>
    <ThemeSwitch />
    <LanguageSelector class={styles.languageSelector} {portalContainer} />
  </div>
{/snippet}

<a href={resolve('#main-content')} class={styles.skipLink}>{locale.skipLink}</a>
<Nav
  action={{ href: repositoryLinks.url, label: locale.repositoryLabel, newTabNotice: locale.newTabNotice }}
  brand={{ href: resolve(routes.home), label: locale.homeLabel, src: tastefullStackLogo }}
  closeMenuLabel={locale.closeMenuLabel}
  {links}
  navigationLabel={locale.navigationLabel}
  openMenuLabel={locale.openMenuLabel}
  {preferences}
  preferencesLabel={locale.preferencesLabel}
/>
<main id='main-content' tabindex='-1' class={styles.main}>
  {@render children()}
</main>
<Footer />

<script lang='ts' module>
  const styles = {
    languageSelector: ctw`
      max-xl:min-h-11
    `,
    main: ctw`
      min-w-0 scroll-mt-(--site-header-height) focus:outline-none
    `,
    preferences: ctw`
      flex items-center gap-4
    `,
    skipLink: ctw`
      sr-only fixed top-4 left-4 z-100 rounded-lg bg-foreground px-5 py-3 text-background
      focus:not-sr-only focus:outline-2 focus:outline-offset-2 focus:outline-ring
    `,
  } satisfies CtwStyles;
</script>
