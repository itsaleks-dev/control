import { useEffect } from "react";

import type { SeoMeta } from "./seo.types";
import { buildOpenGraph } from "./openGraph";
import { buildTwitter } from "./twitter";

export function SeoHead({ meta }: { meta: SeoMeta }) {
  const og = buildOpenGraph(meta);
  const twitter = buildTwitter(meta);

  useEffect(() => {
    document.title = meta.title;

    set("description", meta.description);
    set("og:title", og.title);
    set("og:description", og.description);
    set("og:url", og.url);

    if (og.image) set("og:image", og.image);
    if (twitter.image) set("twitter:image", twitter.image);

    set("twitter:card", twitter.card);
    set("twitter:title", twitter.title);
    set("twitter:description", twitter.description);

    setLink("canonical", meta.canonical);

    if (meta.noIndex) {
      set("robots", "noindex, nofollow");
    } else {
      set("robots", "index, follow");
    }
  }, [meta]);

  return null;
}

function set(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(
    `meta[name="${name}"], meta[property="${name}"]`,
  );

  if (!el) {
    el = document.createElement("meta");
    if (name.startsWith("og:")) el.setAttribute("property", name);
    else el.setAttribute("name", name);
    document.head.appendChild(el);
  }

  el.content = content;
}

function setLink(rel: string, href: string) {
  let link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!link) {
    link = document.createElement("link");
    link.rel = rel;
    document.head.appendChild(link);
  }

  link.href = href;
}
