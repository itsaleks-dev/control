import { PageContainer } from "@/shared/layout";
import * as S from "./MobileSearch.styled";
import { useSearchEngine } from "@/features/search/ui/hooks/useSearchEngine";
import { useSearchOverlay } from "@/features/search/ui/hooks/useSearchOverlay";

export function MobileSearch() {
  const { query, results, isEmpty, typedPlaceholder, handleChange } = useSearchEngine();
  useSearchOverlay();

  return (
    <S.Wrapper data-search-root>
      <PageContainer>
        <S.Inner>
          <S.Input value={query} placeholder={typedPlaceholder} onChange={handleChange} />

          {isEmpty && <S.State>Нічого не знайдено</S.State>}

          {!!results.length && (
            <S.Dropdown>
              {results.map((r) => (
                <S.Item key={r.id} to={`/product/${r.slug}`}>
                  <img src={r.image} />
                  <div>
                    <div>{r.name}</div>
                    <small>{r.volume.label}</small>
                  </div>
                </S.Item>
              ))}
            </S.Dropdown>
          )}
        </S.Inner>
      </PageContainer>
    </S.Wrapper>
  );
}
