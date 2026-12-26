import type { Locale } from '@self/types';

const enUs = {
  pause: 'Pause background video',
  play: 'Play background video',
} satisfies Locale[keyof Locale];

const ptBr: typeof enUs = {
  pause: 'Pausar vídeo de fundo',
  play: 'Reproduzir vídeo de fundo',
};

const esEs: typeof enUs = {
  pause: 'Pausar vídeo de fondo',
  play: 'Reproducir vídeo de fondo',
};

const options = { enUs, esEs, ptBr } satisfies Locale;

export function locale(code: keyof Locale) {
  return options[code];
}
