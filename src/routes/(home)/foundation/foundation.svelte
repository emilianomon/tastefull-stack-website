<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Badge } from '@self/shadcn/components/ui/badge';
  import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@self/shadcn/components/ui/card';
  import { AppStore } from '@self/stores';

  import { locale as l } from './foundation.locale';

  const appStore = AppStore.get();

  let locale = $derived(l(appStore.locale));
</script>

<section id='foundation' aria-labelledby='foundation-heading' class={styles.section}>
  <Badge variant='secondary'>{locale.tagline}</Badge>
  <h2 id='foundation-heading' class={styles.heading}>{locale.heading}</h2>
  <p class={styles.statement}><span class='statement-fill'>{locale.body}</span></p>

  <ul class={styles.facts}>
    {#each locale.facts as fact (fact.id)}
      <li class={styles.fact}>
        <Card class={styles.factCard}>
          <CardHeader class={styles.factHeader}>
            <CardTitle>{fact.title}</CardTitle>
            <CardDescription>{fact.body}</CardDescription>
          </CardHeader>
        </Card>
      </li>
    {/each}
  </ul>
</section>

<script lang='ts' module>
  const styles = {
    fact: ctw`
      min-w-0
    `,
    factCard: ctw`
      h-full rounded-2xl py-5 shadow-none
    `,
    factHeader: ctw`
      gap-2 px-5
    `,
    facts: ctw`
      mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4
    `,
    heading: ctw`
      mt-4 text-3xl font-semibold tracking-tight text-balance
    `,
    section: ctw`
      mx-auto max-w-6xl scroll-mt-(--site-header-height) px-6 py-24 lg:py-32
    `,
    statement: ctw`
      mt-8 max-w-4xl text-3xl leading-[1.12] font-semibold tracking-tight sm:text-4xl lg:text-5xl
    `,
  } satisfies CtwStyles;
</script>

<style>
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      p:has(> .statement-fill) {
        view-timeline: --statement block;
      }

      .statement-fill {
        animation: fill linear both;
        animation-range: cover 22% cover 62%;
        animation-timeline: --statement;
        background-clip: text;
        background-image: linear-gradient(
          90deg,
          var(--foreground) 0 48%,
          transparent 52% 100%
        );
        background-size: 210% 100%;
        color: color-mix(in oklab, var(--foreground) 64%, transparent);
      }
    }
  }

  @keyframes fill {
    from {
      background-position: 100% 0;
    }

    to {
      background-position: 0% 0;
    }
  }
</style>
