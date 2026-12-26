import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  SEARCH_INDEXING: {
    description: 'Set to "disabled" to send a noindex header with every page and endpoint response.',
    schema: (value) => value,
  },
});
