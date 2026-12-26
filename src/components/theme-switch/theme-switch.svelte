<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { Switch } from '@self/shadcn/components/ui/switch';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';

  import { locale as l } from './theme-switch.locale';

  type Props = {
    class?: string;
  };

  const appStore = AppStore.get();

  let { class: className }: Props = $props();

  let isDark = $derived(appStore.theme === 'dark');
  let locale = $derived(l(appStore.locale));

  function onSwitchChange(checked: boolean) {
    appStore.setTheme(checked
      ? 'dark'
      : 'light');
  }
</script>

<span class={ccm(styles.wrapper, cursorPointer, className)}>
  <Switch
    aria-label={locale.ariaLabel}
    checked={isDark}
    class={styles.switch}
    onCheckedChange={onSwitchChange}
  />
  <span aria-hidden='true' class={styles.iconWrapper(isDark)}>
    <Icon type='moon' class={styles.moonIcon} />
    <Icon type='sun' class={styles.sunIcon} />
  </span>
</span>

<script lang='ts' module>
  const styles = {
    iconWrapper: (checked: boolean) => ctw`
      absolute
      left-px
      top-1/2
      z-10
      flex
      size-4
      -translate-y-1/2
      items-center
      justify-center
      pointer-events-none
      text-foreground
      transition-transform
      duration-200
      ease-in-out

      ${checked ? ctw`
        translate-x-[14px]
      ` : ctw`
        translate-x-0
      `}
    `,
    moonIcon: ctw`
      hidden
      size-3
      dark:block
    `,
    sunIcon: ctw`
      size-3
      dark:hidden
    `,
    switch: ctw`
      focus-visible:border-foreground
      focus-visible:ring-foreground/60
    `,
    wrapper: ctw`
      relative
      inline-flex
      items-center
    `,
  } satisfies CtwStyles;
</script>
