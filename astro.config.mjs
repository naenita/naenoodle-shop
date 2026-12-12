// @ts-check
import { defineConfig } from 'astro/config';

const [owner, repository] = process.env.GITHUB_REPOSITORY?.split("/") ?? [];
const isUserSite = repository?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;
const customSite = process.env.SITE_URL;
const base = customSite ? "/" : repository && !isUserSite ? `/${repository}` : "/";
const site = customSite || (owner ? `https://${owner}.github.io` : undefined);

export default defineConfig({
  site,
  base,
  output: "static",
});
