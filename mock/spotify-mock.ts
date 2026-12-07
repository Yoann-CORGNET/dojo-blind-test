import type { Plugin } from 'vite';
import savedTracks from './spotify/saved-tracks.json';

// Faux serveur de l'API Spotify pour le serveur de dev Vite.
// Générer un token demande un compte Premium : `pnpm dev:mock` pointe l'app ici.
// Les morceaux sont réels (ISRC vérifiés sur Deezer) pour que les extraits audio
// soient trouvés ; seuls les identifiants Spotify sont factices.
const BASE_PATH = '/mock/spotify/v1';

export const spotifyMock = (): Plugin => ({
  name: 'spotify-mock',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use(`${BASE_PATH}/me/tracks`, (req, res) => {
      res.setHeader('Content-Type', 'application/json');

      if (!req.headers.authorization?.startsWith('Bearer ')) {
        res.statusCode = 401;
        res.end(
          JSON.stringify({
            error: { status: 401, message: 'No token provided' },
          }),
        );
        return;
      }

      const url = new URL(req.url ?? '', 'http://localhost');
      const limit = Math.min(Number(url.searchParams.get('limit') ?? 20), 50);
      const offset = Number(url.searchParams.get('offset') ?? 0);
      const page = (at: number) =>
        `http://${req.headers.host}${BASE_PATH}/me/tracks?offset=${at}&limit=${limit}`;
      const total = savedTracks.length;

      res.end(
        JSON.stringify({
          href: page(offset),
          items: savedTracks.slice(offset, offset + limit),
          limit,
          offset,
          total,
          next: offset + limit < total ? page(offset + limit) : null,
          previous: offset > 0 ? page(Math.max(offset - limit, 0)) : null,
        }),
      );
    });
  },
});
