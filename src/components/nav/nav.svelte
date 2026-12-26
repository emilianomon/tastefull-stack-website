<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Button } from '@self/shadcn/components/ui/button';
  import type { Snippet } from 'svelte';

  type Props = {
    action: { href: string; label: string; newTabNotice: string; };
    brand: { href: string; label: string; src: string; };
    closeMenuLabel: string;
    links: ReadonlyArray<{ href: string; id: string; label: string; }>;
    navigationLabel: string;
    openMenuLabel: string;
    preferences: Snippet<[HTMLElement | undefined]>;
    preferencesLabel: string;
  };

  let {
    action, brand, closeMenuLabel, links, navigationLabel,
    openMenuLabel, preferences, preferencesLabel,
  }: Props = $props();

  let menuOpen = $state(false);
  let menuContainer = $state<HTMLDetailsElement>();
  let menuTrigger = $state<HTMLElement>();
  const menuId = $props.id();
</script>

<svelte:document
  onpointerdown={(event) => {
    if(menuOpen && menuContainer && !event.composedPath().includes(menuContainer)) {
      menuOpen = false;
    }
  }}
/>

<svelte:window
  onkeydown={(event) => {
    if(event.key === 'Escape' && !event.defaultPrevented && menuOpen) {
      menuOpen = false;
      menuTrigger?.focus();
    }
  }}
  onpopstate={() => { menuOpen = false; }}
/>

<header class={styles.header}>
  <div class={styles.container}>
    <Button
      variant='ghost'
      href={brand.href}
      class={styles.brandLink}
      aria-label={brand.label}
      onclick={() => { menuOpen = false; }}
    >
      <img src={brand.src} alt='' width='393' height='62' class={styles.logo} />
    </Button>

    <nav class={styles.desktopNav} aria-label={navigationLabel}>
      {#each links as link (link.id)}
        <Button variant='ghost' class={styles.link} href={link.href}>{link.label}</Button>
      {/each}
    </nav>

    <div class={styles.desktopActions}>
      {@render preferences(undefined)}
      <Button href={action.href} target='_blank' rel='noopener noreferrer' class={styles.action}>
        {action.label}
        <Icon type='arrow-up-right' />
        <span class={styles.srOnly}>{action.newTabNotice}</span>
      </Button>
    </div>

    <details
      bind:this={menuContainer}
      bind:open={menuOpen}
      class={styles.mobileMenu}
    >
      <summary
        bind:this={menuTrigger}
        class={styles.menuTrigger}
        aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
        aria-expanded={menuOpen}
        aria-controls={menuId}
      >
        <Icon type={menuOpen ? 'x' : 'menu'} class={styles.menuIcon} />
      </summary>
      <div id={menuId} class={styles.menuPanel}>
        <nav class={styles.mobileNav} aria-label={navigationLabel}>
          {#each links as link (link.id)}
            <Button variant='ghost' class={styles.mobileLink} href={link.href} onclick={() => { menuOpen = false; }}>
              {link.label}
            </Button>
          {/each}
        </nav>
        <div class={styles.preferences}>
          <span class={styles.preferencesLabel}>{preferencesLabel}</span>
          {@render preferences(menuContainer)}
        </div>
        <Button
          href={action.href}
          target='_blank'
          rel='noopener noreferrer'
          class={styles.mobileAction}
          onclick={() => { menuOpen = false; }}
        >
          {action.label}
          <Icon type='arrow-up-right' />
          <span class={styles.srOnly}>{action.newTabNotice}</span>
        </Button>
      </div>
    </details>
  </div>
</header>

<script lang='ts' module>
  const styles = {
    action: ctw`px-3 focus-visible:border-foreground focus-visible:ring-foreground/60 [a]:hover:bg-primary hover:brightness-90`,
    brandLink: ctw`inline-flex h-auto min-h-11 shrink-0 rounded-md p-0 hover:bg-transparent dark:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring`,
    container: ctw`mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-6`,
    desktopActions: ctw`hidden shrink-0 items-center gap-3 xl:flex`,
    desktopNav: ctw`hidden min-w-0 items-center gap-1 xl:flex`,
    header: ctw`sticky top-0 z-50 h-(--site-header-height) border-b bg-background/98 backdrop-blur-sm`,
    link: ctw`text-muted-foreground`,
    logo: ctw`h-7 w-auto`,
    menuIcon: ctw`size-5`,
    menuPanel: ctw`absolute inset-x-0 top-full max-h-[calc(100svh-var(--site-header-height))] overflow-y-auto border-b bg-background px-6 py-4`,
    menuTrigger: ctw`-mr-2.5 flex size-11 cursor-pointer list-none items-center justify-center rounded-lg hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden`,
    mobileAction: ctw`mt-4 h-11 w-full focus-visible:border-foreground focus-visible:ring-foreground/60 [a]:hover:bg-primary hover:brightness-90`,
    mobileLink: ctw`-mx-2.5 h-auto min-h-11 justify-start whitespace-normal`,
    mobileMenu: ctw`xl:hidden`,
    mobileNav: ctw`flex flex-col`,
    preferences: ctw`mt-4 flex flex-wrap items-center justify-between gap-4 border-t pt-4`,
    preferencesLabel: ctw`text-sm text-muted-foreground`,
    srOnly: ctw`sr-only`,
  } satisfies CtwStyles;
</script>
