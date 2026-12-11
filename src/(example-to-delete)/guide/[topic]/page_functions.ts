import type { PageFunctions } from "./dinou";

// Pre-renders all 3 guide topics at build time (SSG & `export-static`).
export const getStaticPaths: PageFunctions["getStaticPaths"] = async () => [
  "routing",
  "caching",
  "server-functions",
];

// Optional route segment caching controls:
// export const revalidate: PageFunctions["revalidate"] = 60; // ISR every 60s (0 = dynamic SSR)
// export const ppr: PageFunctions["ppr"] = true;             // Partial Prerendering
