<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { repositoryLinks } from '@self/consts';
  import { Badge } from '@self/shadcn/components/ui/badge';
  import { Button } from '@self/shadcn/components/ui/button';
  import { Card } from '@self/shadcn/components/ui/card';
  import { AppStore } from '@self/stores';

  import { locale as l } from './start.locale';

  const appStore = AppStore.get();
  const commands = [
    { id: 'clone', text: `git clone ${repositoryLinks.cloneUrl}` },
    { id: 'enter', text: 'cd tastefull-stack' },
    { id: 'copy', text: 'cp -R website-template ../my-website' },
  ];

  let locale = $derived(l(appStore.locale));
</script>

<section id='start' aria-labelledby='start-heading' class={styles.section}>
  <Card class={styles.card}>
    <Badge variant='secondary' class={styles.eyebrow}>{locale.eyebrow}</Badge>
    <h2 id='start-heading' class={styles.heading}>{locale.heading}</h2>
    <p class={styles.body}>{locale.body}</p>
    <ol aria-label={locale.commandsLabel} class={styles.commands}>
      {#each commands as command (command.id)}
        <li><code class={styles.command}>{command.text}</code></li>
      {/each}
    </ol>
    <Button
      href={repositoryLinks.url}
      target='_blank'
      rel='noopener noreferrer'
      size='lg'
      class={styles.action}
    >
      {locale.viewRepository}
      <Icon type='arrow-up-right' />
      <span class={styles.notice}>{locale.externalNotice}</span>
    </Button>
  </Card>
</section>

<script lang='ts' module>
  const styles = {
    action: ctw`
      mt-2 h-auto min-h-11 px-4 whitespace-normal focus-visible:border-foreground focus-visible:ring-foreground/60 [a]:hover:bg-primary hover:brightness-90 lg:min-h-9
    `,
    body: ctw`
      max-w-xl text-base leading-7 text-pretty text-muted-foreground
    `,
    card: ctw`
      items-center gap-4 rounded-3xl px-6 py-14 text-center shadow-none lg:py-20
    `,
    command: ctw`
      font-mono text-sm leading-6 wrap-anywhere
    `,
    commands: ctw`
      my-4 w-full max-w-2xl space-y-1 rounded-2xl border bg-muted/50 px-4 py-4 text-left sm:px-6
    `,
    eyebrow: ctw`
      shrink whitespace-normal
    `,
    heading: ctw`
      max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-balance lg:text-4xl
    `,
    notice: ctw`
      sr-only
    `,
    section: ctw`
      mx-auto max-w-6xl scroll-mt-(--site-header-height) px-6 py-24 lg:py-32
    `,
  } satisfies CtwStyles;
</script>
