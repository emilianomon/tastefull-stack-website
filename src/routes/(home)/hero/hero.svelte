<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Scene } from '@self/components/scene';
  import { repositoryLinks, routes } from '@self/consts';
  import { Badge } from '@self/shadcn/components/ui/badge';
  import { Button } from '@self/shadcn/components/ui/button';
  import { AppStore } from '@self/stores';

  import { resolve } from '$app/paths';

  import { locale as l } from './hero.locale';

  const appStore = AppStore.get();

  let locale = $derived(l(appStore.locale));
  let stages = $derived([
    { href: resolve(routes.website), id: 'website', title: locale.stages.website },
    { href: resolve(routes.webapp), id: 'webapp', title: locale.stages.webapp },
    { href: resolve(routes.service), id: 'service', title: locale.stages.service },
    { href: resolve(routes.agents), id: 'agents', title: locale.stages.agents },
  ]);
</script>

<section aria-labelledby='hero-heading' class={styles.section}>
  <div class={styles.frame}>
    <div class={styles.content}>
      <div class={styles.copy}>
        <Badge variant='outline' class={styles.eyebrow}>{locale.eyebrow}</Badge>
        <h1 id='hero-heading' class={styles.heading}>
          <span class={styles.headingLine}>{locale.heading.lead}</span>
          <span class={styles.headingLine}>{locale.heading.rest}</span>
        </h1>
        <p class={styles.body}>{locale.body}</p>
        <div class={styles.actions}>
          <Button
            href={repositoryLinks.url}
            target='_blank'
            rel='noopener noreferrer'
            size='lg'
            class={[styles.action, styles.primaryAction]}
          >
            {locale.viewRepository}
            <Icon type='arrow-up-right' />
            <span class={styles.notice}>{locale.externalNotice}</span>
          </Button>
          <Button
            href={resolve(routes.website)}
            variant='outline'
            size='lg'
            class={[styles.action, styles.secondaryAction]}
          >
            {locale.exploreTemplates}
            <Icon type='arrow-right' />
          </Button>
        </div>
      </div>

      <nav aria-labelledby='hero-stages-label' class={styles.stagesPanel}>
        <p id='hero-stages-label' class={styles.stagesLabel}>{locale.stagesLabel}</p>
        <ol class={styles.stages}>
          {#each stages as stage, index (stage.id)}
            <li>
              <Button href={stage.href} variant='outline' class={styles.stage}>
                <span aria-hidden='true' class={styles.stageNumber}>0{index + 1}</span>
                {stage.title}
              </Button>
            </li>
          {/each}
        </ol>
      </nav>
    </div>
    <Scene toggleSide='bottom' />
  </div>
</section>

<script lang='ts' module>
  const styles = {
    action: ctw`
      h-auto min-h-11 shrink scroll-mt-(--site-header-height) px-4 whitespace-normal
      focus-visible:border-foreground focus-visible:ring-foreground/60 lg:min-h-9
    `,
    actions: ctw`
      flex flex-wrap items-center justify-center gap-3 pt-1 motion-safe:animate-rise motion-safe:[animation-delay:360ms]
    `,
    body: ctw`
      max-w-176 text-base leading-7 text-pretty motion-safe:animate-rise motion-safe:[animation-delay:240ms]
    `,
    content: ctw`
      pointer-events-none relative z-10 flex flex-1 flex-col gap-12 px-4 pt-16 pb-16
      *:pointer-events-auto sm:px-6
    `,
    copy: ctw`
      mx-auto flex w-full max-w-4xl min-w-0 flex-col items-center gap-5 text-center
    `,
    eyebrow: ctw`
      bg-background/90 motion-safe:animate-rise
    `,
    frame: ctw`
      relative isolate flex min-h-[calc(100dvh-var(--site-header-height)-1rem)] flex-col overflow-clip
      rounded-3xl bg-muted sm:min-h-[calc(100dvh-var(--site-header-height)-2rem)]
    `,
    heading: ctw`
      text-4xl leading-[1.05] font-semibold tracking-tighter text-balance
      sm:text-5xl lg:text-6xl motion-safe:animate-rise motion-safe:[animation-delay:120ms]
    `,
    headingLine: ctw`
      block
    `,
    notice: ctw`
      sr-only
    `,
    primaryAction: ctw`
      [a]:hover:bg-primary hover:brightness-90
    `,
    secondaryAction: ctw`
      bg-background/90 hover:bg-background dark:bg-background/90 dark:hover:bg-background
    `,
    section: ctw`
      p-2 sm:p-4
    `,
    stage: ctw`
      h-full min-h-11 w-full scroll-mt-(--site-header-height) justify-start gap-2.5 px-3 py-2 text-left whitespace-normal
      dark:focus-visible:border-ring
    `,
    stageNumber: ctw`
      text-muted-foreground tabular-nums group-hover/button:text-foreground
    `,
    stages: ctw`
      grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4
    `,
    stagesLabel: ctw`
      mb-3 text-sm font-medium
    `,
    stagesPanel: ctw`
      mx-auto mt-auto w-full max-w-276 rounded-xl border bg-background/90 p-4 backdrop-blur-sm
      motion-safe:animate-rise motion-safe:[animation-delay:480ms]
    `,
  } satisfies CtwStyles;
</script>
