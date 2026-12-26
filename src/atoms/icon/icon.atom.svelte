<script lang='ts'>
  import ArrowRight from '@lucide/svelte/icons/arrow-right';
  import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
  import Globe from '@lucide/svelte/icons/globe';
  import Menu from '@lucide/svelte/icons/menu';
  import Moon from '@lucide/svelte/icons/moon';
  import Pause from '@lucide/svelte/icons/pause';
  import Play from '@lucide/svelte/icons/play';
  import Sun from '@lucide/svelte/icons/sun';
  import X from '@lucide/svelte/icons/x';
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';

  type Props = {
    class?: string;
    type: keyof typeof icons;
  };

  const icons = {
    'arrow-right': ArrowRight,
    'arrow-up-right': ArrowUpRight,
    globe: Globe,
    menu: Menu,
    moon: Moon,
    pause: Pause,
    play: Play,
    sun: Sun,
    x: X,
  };

  let { class: className, type }: Props = $props();
  let Component = $derived(icons[type]);
</script>

<Component
  aria-hidden='true'
  class={ccm(styles.wrapper, className)}
  data-icon-type={type}
/>

<script lang='ts' module>
  const styles = {
    wrapper: ctw`
      size-4
    `,
  } satisfies CtwStyles;
</script>
