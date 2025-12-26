import { useEffect, useState } from "react";
import type { Category } from "@/entities";
import { categoriesApi } from "@/shared/api/fakeApi";
import * as S from "./TopCategoriesGrid.styled";
import { TOP_CATEGORIES_TEXT as T } from "./TopCategoriesGrid.text";

export function TopCategoriesGrid() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    categoriesApi
      .getCategories()
      .then((res) => setCategories(res.filter((c) => c.isActive && !c.parentId)));
  }, []);

  return (
    <S.Section>
      <S.Header>
        <S.Title>{T.TITLE}</S.Title>
        <S.Subtitle>{T.SUBTITLE}</S.Subtitle>
      </S.Header>

      <S.Rail>
        {categories.map((c, i) => (
          <S.Pill key={c.id} to={`/catalog/${c.slug}`} style={{ ["--i" as any]: i }}>
            <S.Index>{String(i + 1).padStart(2, "0")}</S.Index>
            <S.Label>{c.name}</S.Label>
          </S.Pill>
        ))}
      </S.Rail>
    </S.Section>
  );
}
