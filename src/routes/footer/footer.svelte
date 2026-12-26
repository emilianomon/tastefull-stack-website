<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import tastefullStackLogo from '@self/assets/tastefull-stack-logo.svg';
  import { Icon } from '@self/atoms';
  import { Scene } from '@self/components/scene';
  import { repositoryLinks, routes } from '@self/consts';
  import { Button } from '@self/shadcn/components/ui/button';
  import { Separator } from '@self/shadcn/components/ui/separator';
  import { AppStore } from '@self/stores';

  import { resolve } from '$app/paths';

  import { locale as l } from './footer.locale';

  const appStore = AppStore.get();

  let locale = $derived(l(appStore.locale));
  let links = $derived([
    { href: resolve(routes.foundation), id: 'foundation', label: locale.links.foundation },
    { href: resolve(routes.website), id: 'website', label: locale.links.website },
    { href: resolve(routes.webapp), id: 'webapp', label: locale.links.webapp },
    { href: resolve(routes.service), id: 'service', label: locale.links.service },
    { href: resolve(routes.agents), id: 'agents', label: locale.links.agents },
    { href: resolve(routes.start), id: 'start', label: locale.links.start },
  ]);
</script>

<footer class={styles.footer}>
  <div class={styles.frame}>
    <Scene />
    <div class={styles.panel}>
      <div class={styles.top}>
        <div class={styles.brand}>
          <a href={resolve(routes.home)} class={styles.brandLink} aria-label={locale.homeLabel}>
            <img src={tastefullStackLogo} width='393' height='62' alt='' class={styles.logo} />
          </a>
          <p class={styles.tagline}>{locale.tagline}</p>
          <p class={styles.description}>{locale.description}</p>
        </div>
        <nav aria-label={locale.navigationLabel} class={styles.navigation}>
          {#each links as link (link.id)}
            <Button variant='link' class={styles.link} href={link.href}>{link.label}</Button>
          {/each}
        </nav>
      </div>
      <Separator />
      <div class={styles.bottom}>
        <p class={styles.licence}>{locale.licenceNotice}</p>
        <Button
          variant='link'
          class={styles.externalLink}
          href={repositoryLinks.url}
          target='_blank'
          rel='noopener noreferrer'
        >
          {locale.repositoryLabel}
          <Icon type='arrow-up-right' class={styles.icon} />
          <span class={styles.notice}>{locale.newTabNotice}</span>
        </Button>
      </div>
    </div>
  </div>
</footer>

<script lang='ts' module>
  const styles = {
    bottom: ctw`
      flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between
    `,
    brand: ctw`
      max-w-sm
    `,
    brandLink: ctw`
      inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring
    `,
    description: ctw`
      mt-1 text-sm text-pretty text-foreground/80
    `,
    externalLink: ctw`
      h-11 px-0 text-foreground/80 hover:text-foreground lg:h-8
    `,
    footer: ctw`
      p-2 sm:p-4
    `,
    frame: ctw`
      relative isolate flex flex-col justify-end overflow-clip rounded-3xl bg-muted px-2 pt-48 pb-2
      sm:px-6 sm:pb-6 lg:min-h-[75svh]
    `,
    icon: ctw`
      size-3.5
    `,
    licence: ctw`
      text-sm text-foreground/80
    `,
    link: ctw`
      h-auto min-h-11 justify-start px-0 text-left whitespace-normal text-foreground/80 hover:text-foreground lg:min-h-8
    `,
    logo: ctw`
      h-7 w-auto
    `,
    navigation: ctw`
      grid grid-cols-2 gap-x-8 sm:flex sm:flex-wrap sm:gap-x-6
    `,
    notice: ctw`
      sr-only
    `,
    panel: ctw`
      relative mx-auto flex w-full max-w-276 flex-col gap-6 rounded-2xl border-3 border-primary bg-background/90 px-5 py-6
      sm:px-6 lg:px-8 lg:py-8
    `,
    tagline: ctw`
      mt-4 text-sm font-medium
    `,
    top: ctw`
      flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-12
    `,
  } satisfies CtwStyles;
</script>
