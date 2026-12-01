import { defineConfig } from "astro/config";

// En tu computadora funciona en la raíz (/). En GitHub Actions toma el usuario y el
// nombre del repositorio y publica en https://USUARIO.github.io/REPO/ automáticamente.
const [owner, repo] = (process.env.GITHUB_REPOSITORY || "").split("/");
const isUserSite = repo && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const customDomain = process.env.CUSTOM_DOMAIN; // opcional, ej: www.minegocio.com

export default defineConfig({
  site: customDomain ? `https://${customDomain}` : owner ? `https://${owner}.github.io` : undefined,
  base: customDomain || !repo || isUserSite ? "/" : `/${repo}`,
});
