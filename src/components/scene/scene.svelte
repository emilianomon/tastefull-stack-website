<script lang='ts'>
  import { ctw, type CtwStyles } from '@packages/ctw';
  import dayClip from '@self/assets/scene/scene-day.mp4';
  import dayStill from '@self/assets/scene/scene-day.webp';
  import nightClip from '@self/assets/scene/scene-night.mp4';
  import nightStill from '@self/assets/scene/scene-night.webp';
  import { Icon } from '@self/atoms';
  import { Button } from '@self/shadcn/components/ui/button';
  import { AppStore } from '@self/stores';
  import { onMount } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';

  import { locale as l } from './scene.locale';

  type Props = { toggleSide?: 'bottom' | 'top'; };

  let { toggleSide = 'top' }: Props = $props();

  const appStore = AppStore.get();

  let failedClip = $state('');
  let isMounted = $state(false);
  let isOnScreen = $state(false);
  let readyClip = $state('');
  let scene = $state<HTMLDivElement>();
  let video = $state<HTMLVideoElement>();

  let clip = $derived(appStore.theme === 'dark' ? nightClip : dayClip);
  let hasMotion = $derived(isMounted && !prefersReducedMotion.current && failedClip !== clip);
  let locale = $derived(l(appStore.locale));

  onMount(() => {
    isMounted = true;
  });

  $effect(() => {
    if(!scene) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      isOnScreen = entries.at(-1)?.isIntersecting ?? false;
    });

    observer.observe(scene);

    return () => {
      observer.disconnect();
    };
  });

  $effect(() => {
    if(!video) {
      return;
    }

    if(appStore.isScenePaused || !isOnScreen) {
      video.pause();

      return;
    }

    video.play().catch((error: unknown) => {
      if(error instanceof DOMException && error.name === 'NotAllowedError') {
        appStore.isScenePaused = true;
      }
    });
  });
</script>

<div bind:this={scene} class={styles.scene}>
  <div
    aria-hidden='true'
    class={styles.still}
    style:--scene-still-day={`url("${dayStill}")`}
    style:--scene-still-night={`url("${nightStill}")`}
  >
    {#if hasMotion}
      {#key clip}
        <video
          bind:this={video}
          class={styles.video}
          data-ready={readyClip === clip}
          loop
          muted
          onerror={() => { failedClip = clip; }}
          onloadeddata={() => { readyClip = clip; }}
          playsinline
          preload='none'
          src={clip}
        ></video>
      {/key}
    {/if}
  </div>
  <div aria-hidden='true' class={styles.scrim}></div>
  {#if hasMotion}
    <Button
      aria-label={appStore.isScenePaused ? locale.play : locale.pause}
      class={styles.toggle}
      data-side={toggleSide}
      onclick={() => { appStore.isScenePaused = !appStore.isScenePaused; }}
      size='icon-lg'
      variant='outline'
    >
      <Icon type={appStore.isScenePaused ? 'play' : 'pause'} />
    </Button>
  {/if}
</div>

<script lang='ts' module>
  const styles = {
    scene: ctw`
      absolute inset-0 [clip-path:inset(0_round_var(--radius-3xl))]
    `,
    scrim: ctw`
      absolute inset-0 bg-linear-to-b from-background/75 via-background/60 via-65% to-transparent
    `,
    still: ctw`
      absolute inset-0 bg-(image:--scene-still-day) bg-cover bg-position-[70%_60%]
      motion-safe:fixed motion-safe:right-(--scrollbar-width,0px) motion-safe:bottom-auto motion-safe:h-lvh dark:bg-(image:--scene-still-night)
    `,
    toggle: ctw`
      absolute right-3 size-11 scroll-mt-(--site-header-height) cursor-pointer bg-background/85 backdrop-blur-sm
      data-[side=bottom]:bottom-3 data-[side=top]:top-3
      hover:bg-background focus-visible:border-foreground focus-visible:ring-foreground/60 dark:bg-background/85 dark:hover:bg-background lg:size-9
    `,
    video: ctw`
      size-full object-cover object-[70%_60%] opacity-0 transition-opacity duration-700
      data-[ready=true]:opacity-100
    `,
  } satisfies CtwStyles;
</script>
