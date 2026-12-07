import { defineConfig } from 'orval';

export default defineConfig({
  spotify: {
    output: {
      mode: 'tags-split',
      // Kept apart from src/lib/spotify/model, written by scripts/generate-spotify-client.py
      target: 'src/lib/spotify/orval/api',
      schemas: 'src/lib/spotify/orval/model',
      client: 'swr',
      mock: false,
      override: {
        // Adds the base URL (real API or `pnpm dev:mock` server) and the token
        mutator: {
          path: 'src/lib/spotify/spotifyFetch.ts',
          name: 'spotifyFetch',
        },
        // Return the response body directly; errors are thrown by spotifyFetch
        fetch: { includeHttpResponseReturnType: false },
      },
    },
    input: {
      target: './openapi.json',
    },
  },
});
