<script lang='ts'>
  import { ccm } from '@packages/ccm';
  import { ctw, type CtwStyles } from '@packages/ctw';
  import { Icon } from '@self/atoms';
  import { LocaleService } from '@self/services';
  import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
  } from '@self/shadcn/components/ui/select';
  import { AppStore } from '@self/stores';
  import { cursorPointer } from '@self/styles';
  import type { LocaleCode } from '@self/types';

  import { refreshAll } from '$app/navigation';
  import { resolve } from '$app/paths';

  import { locale as l } from './language-selector.locale';

  type Props = {
    class?: string;
    portalContainer?: HTMLElement;
  };

  const appStore = AppStore.get();

  let { class: className, portalContainer }: Props = $props();

  let isOpen = $state(false);
  let locale = $derived(l(appStore.locale));
  let languageOptions = $derived(locale.options);

  function resolveLocaleLabel(locale: LocaleCode) {
    return languageOptions.find((option) => option.code === locale)?.label ?? languageOptions[0].label;
  }

  async function onLocaleChange(value: string) {
    if(!LocaleService.isValid(value)) {
      return;
    }

    try {
      const response = await fetch(resolve('/api/preferences/locale'), {
        body: JSON.stringify({ locale: value }),
        headers: {
          'content-type': 'application/json',
        },
        method: 'POST',
      });

      if(!response.ok) {
        return;
      }

      appStore.setLocale(value);
      await refreshAll();
    } catch {
      return;
    }
  }
</script>

<svelte:window onpopstate={() => { isOpen = false; }} />

<Select type='single' value={appStore.locale} onValueChange={onLocaleChange} bind:open={isOpen}>
  <SelectTrigger
    aria-label={locale.ariaLabel}
    size='sm'
    class={ccm(styles.trigger, cursorPointer, className)}
  >
    <Icon type='globe' class={styles.icon} />
    <span data-slot='select-value' class={styles.value}>
      {resolveLocaleLabel(appStore.locale)}
    </span>
  </SelectTrigger>

  <SelectContent class={styles.content} portalProps={{ to: portalContainer }}>
    <SelectGroup>
      {#each languageOptions as option (option.code)}
        <SelectItem value={option.code} label={option.label} class={cursorPointer} />
      {/each}
    </SelectGroup>
  </SelectContent>
</Select>

<script lang='ts' module>
  const styles = {
    content: ctw`
      min-w-20
      data-closed:animate-none!
    `,
    icon: ctw`
      size-3.5
      text-muted-foreground
    `,
    trigger: ctw`
      w-max
      min-w-24
      shrink-0
      border-border/60
      bg-background/40
      text-[0.7rem]
      font-medium
      text-muted-foreground
      shadow-none
      hover:bg-background/70
      hover:text-foreground
    `,
    value: ctw`
      inline-flex
      shrink-0
      items-center
      gap-1.5
      whitespace-nowrap
    `,
  } satisfies CtwStyles;
</script>
