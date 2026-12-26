<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Badge } from '@self/shadcn/components/ui/badge';
  import { Button } from '@self/shadcn/components/ui/button';
  import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardTitle,
  } from '@self/shadcn/components/ui/card';

  type Props = {
    action: { href: string; label: string; newTabNotice: string; };
    activities: ReadonlyArray<{ body: string; id: string; title: string; }>;
    body: string;
    details: ReadonlyArray<{ id: string; label: string; value: string; }>;
    detailsLabel: string;
    heading: string;
    id: string;
    order: number;
    tagline: string;
  };

  let { action, activities, body, details, detailsLabel, heading, id, order, tagline }: Props = $props();
</script>

<div {id} style:--phase-order={order} class={styles.anchor}></div>
<section aria-labelledby={`${id}-heading`} style:--phase-order={order} class={styles.section}>
  <Card class={styles.card}>
    <CardContent class={styles.content}>
      <div class={styles.intro}>
        <Badge variant='outline'>{tagline}</Badge>
        <h2 id={`${id}-heading`} class={styles.heading}>{heading}</h2>
        <p class={styles.body}>{body}</p>
        <Button
          href={action.href}
          target='_blank'
          rel='noopener noreferrer'
          variant='outline'
          size='lg'
          class={styles.action}
        >
          {action.label}
          <Icon type='arrow-up-right' />
          <span class={styles.notice}>{action.newTabNotice}</span>
        </Button>
      </div>

      <ul class={styles.activities}>
        {#each activities as activity (activity.id)}
          <li class={styles.activity}>
            <CardTitle class={styles.activityTitle}>{activity.title}</CardTitle>
            <CardDescription class={styles.activityBody}>{activity.body}</CardDescription>
          </li>
        {/each}
      </ul>
    </CardContent>

    <CardFooter class={styles.footer}>
      <h3 class={styles.detailsLabel}>{detailsLabel}</h3>
      <dl class={styles.details}>
        {#each details as detail (detail.id)}
          <div class={styles.detail}>
            <dt>{detail.label}</dt>
            <dd class={styles.detailValue}>{detail.value}</dd>
          </div>
        {/each}
      </dl>
    </CardFooter>
  </Card>
</section>

<script lang='ts' module>
  const styles = {
    action: ctw`
      mt-6 h-auto min-h-11 px-4 whitespace-normal lg:mt-8 lg:min-h-9
    `,
    activities: ctw`
      min-w-0 divide-y
    `,
    activity: ctw`
      py-5 first:pt-0 last:pb-0
    `,
    activityBody: ctw`
      mt-2 leading-6 text-pretty
    `,
    activityTitle: ctw`
      leading-snug text-balance
    `,
    anchor: ctw`
      mt-6 scroll-mt-[calc(var(--site-header-height)+1.5rem)]
      stage:scroll-mt-[calc(var(--site-header-height)+1.5rem+var(--phase-order)*0.75rem)]
    `,
    body: ctw`
      mt-4 max-w-md text-base leading-7 text-pretty text-muted-foreground lg:mt-6 lg:text-lg lg:leading-8
    `,
    card: ctw`
      gap-0 overflow-hidden rounded-3xl py-0 shadow-none
      stage:min-h-[min(calc(100dvh-var(--site-header-height)-5.25rem),38rem)]
    `,
    content: ctw`
      grid flex-1 gap-10 p-6 lg:grid-cols-2 lg:gap-16 lg:p-10
    `,
    detail: ctw`
      flex items-baseline gap-2
    `,
    detailValue: ctw`
      text-muted-foreground
    `,
    details: ctw`
      flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs leading-5
    `,
    detailsLabel: ctw`
      text-sm leading-6 font-semibold
    `,
    footer: ctw`
      flex-col items-start gap-2 border-t bg-muted/50 py-5 lg:px-10
    `,
    heading: ctw`
      mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance lg:text-5xl
    `,
    intro: ctw`
      min-w-0
    `,
    notice: ctw`
      sr-only
    `,
    section: ctw`
      stage:sticky stage:top-[calc(var(--site-header-height)+1.5rem+var(--phase-order)*0.75rem)]
      stage:has-focus-visible:z-10
    `,
  } satisfies CtwStyles;
</script>
