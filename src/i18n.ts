import es from "./content.json";
import en from "./content.en.json";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// /en/... = inglés; cualquier otra ruta = español (quita antes la base del sitio, p. ej. /grupoh)
export function getContent(pathname: string) {
  const path = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return path === "/en" || path.startsWith("/en/") ? en : es;
}

// Ruta que respeta la base del sitio (necesario en GitHub Pages: /nombre-del-repo/)
export function url(path = "") {
  return `${base}/${path.replace(/^\//, "")}`;
}
