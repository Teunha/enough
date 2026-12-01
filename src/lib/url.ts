// Gör interna länkar rätt oavsett var sajten ligger (t.ex. /enough/ på GitHub Pages eller / på egen domän).
const bas = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => (path.startsWith('/') ? bas + path : path);
