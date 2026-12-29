// Point d'entrée Netlify Function : /api/actions (voir netlify.toml).
// Le stockage partagé entre tous les appareils est Netlify Blobs,
// inclus dans le compte Netlify du site, sans compte externe à créer.

import { getStore } from "@netlify/blobs";
import { createHandler } from "./core.mjs";

export default async (request) => {
  const store = getStore({ name: "configurateur-dh", consistency: "strong" });
  return createHandler(store)(request);
};

export const config = { path: "/api/actions" };
