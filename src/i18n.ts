import es from "./content.json";
import en from "./content.en.json";

// /en/... = inglés; cualquier otra ruta = español
export function getContent(pathname: string) {
  return pathname === "/en" || pathname.startsWith("/en/") ? en : es;
}
