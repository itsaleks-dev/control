import type { Product } from "./products.types";

import { CONDITION_KEYWORDS, NEEDS_KEYWORDS } from "./keywords";

const normalizationCache = new Map<string, string>();

function normalizeText(text: string): string {
  if (normalizationCache.has(text)) {
    return normalizationCache.get(text)!;
  }

  const normalized = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,/#!$%^&*;:{}="_`~()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  normalizationCache.set(text, normalized);
  return normalized;
}

function extractWordRoot(word: string): string {
  return word.replace(/(ing|ness|nesses|s|es|ed|ія|ість|ого|ий|ій|е|а|у|ою|і)$/g, "");
}

function safeMatch(text: string, keyword: string): boolean {
  if (keyword.includes(" ")) {
    return text.includes(keyword);
  }

  return text.split(" ").some((word) => {
    const wordRoot = extractWordRoot(word);
    const keyRoot = extractWordRoot(keyword);

    return word === keyword || wordRoot === keyRoot || word.startsWith(keyword);
  });
}

function matchesKeyword(text: string, keyword: string): boolean {
  return safeMatch(text, normalizeText(keyword));
}

export function enrichProductWithAutoTags(product: Product): Product {
  const combinedText = normalizeText(
    [...(product.tags ?? []), product.shortDescription ?? "", product.description ?? ""].join(" "),
  );

  const needs = new Set<string>();
  const conditions = new Set<string>();

  for (const [keyword, categoryId] of Object.entries(NEEDS_KEYWORDS)) {
    if (matchesKeyword(combinedText, keyword)) {
      needs.add(categoryId);
    }
  }

  for (const [keyword, categoryId] of Object.entries(CONDITION_KEYWORDS)) {
    if (matchesKeyword(combinedText, keyword)) {
      conditions.add(categoryId);
    }
  }

  return {
    ...product,
    needs: product.needs?.length ? product.needs : Array.from(needs),
    condition: product.condition?.length ? product.condition : Array.from(conditions),
  };
}
