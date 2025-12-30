import { Link } from "react-router-dom";

import { useSearchOverlay } from "@/features/search/ui/hooks";

import { formatPrice } from "@/shared/lib/formatPrice";

import {
  Overlay,
  Panel,
  TopRow,
  InputStyled,
  CloseButton,
  Results,
  ResultItem,
  ResultThumb,
  ResultInfo,
  ResultTitle,
  ResultPrice,
  LoadingText,
  EmptyState,
} from "./SearchOverlay.styled";

export function SearchOverlay() {
  const { isOpen, isClosing, query, status, results, typedPlaceholder, handleChange, handleClose } =
    useSearchOverlay();

  if (!isOpen && !isClosing) return null;

  return (
    <>
      <Overlay $closing={isClosing} onClick={handleClose} />

      <Panel $closing={isClosing} onClick={(e) => e.stopPropagation()}>
        <TopRow>
          <InputStyled
            autoFocus
            value={query}
            onChange={handleChange}
            placeholder={query ? "" : typedPlaceholder}
            $hasValue={query.length > 0}
          />
          <CloseButton onClick={handleClose}>×</CloseButton>
        </TopRow>

        <Results>
          {query && status === "loading" && <LoadingText>Шукаємо продукти…</LoadingText>}

          {query && results.length === 0 && status !== "loading" && (
            <EmptyState>Нічого не знайдено</EmptyState>
          )}

          {results.map((r) => (
            <ResultItem key={r.id} as={Link} to={`/products/${r.slug}`} onClick={handleClose}>
              <ResultThumb>
                <img src={r.image} alt={r.name} loading="lazy" />
              </ResultThumb>

              <ResultInfo>
                <ResultTitle>
                  {r.name} — {r.volume.label ?? `${r.volume.value} мл`}
                </ResultTitle>
              </ResultInfo>

              <ResultPrice>{formatPrice(r.volume.price)}</ResultPrice>
            </ResultItem>
          ))}
        </Results>
      </Panel>
    </>
  );
}

export default SearchOverlay;
