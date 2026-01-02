import { Link, useNavigate } from "react-router-dom";

import { useSearchOverlay } from "@/features/search/ui/hooks";

import { formatPrice } from "@/shared/lib/formatPrice";

import { SEARCH_OVERLAY_TEXT } from "./SearchOverlay.text";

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
  ViewAllLink,
} from "./SearchOverlay.styled";

const MIN_QUERY_LENGTH = 3;

export function SearchOverlay() {
  const navigate = useNavigate();

  const { isOpen, isClosing, query, status, results, typedPlaceholder, handleChange, handleClose } =
    useSearchOverlay();

  if (!isOpen && !isClosing) return null;

  const isValidQuery = query.trim().length >= MIN_QUERY_LENGTH;

  const goToSearchPage = () => {
    if (!isValidQuery) return;
    handleClose();
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <Overlay $closing={isClosing} onClick={handleClose} />

      <Panel $closing={isClosing} onClick={(e) => e.stopPropagation()}>
        <TopRow>
          <InputStyled
            autoFocus
            value={query}
            onChange={handleChange}
            onKeyDown={(e) => e.key === "Enter" && goToSearchPage()}
            placeholder={query ? "" : typedPlaceholder}
          />
          <CloseButton onClick={handleClose}>×</CloseButton>
        </TopRow>

        <Results>
          {query.length > 0 && !isValidQuery && (
            <EmptyState>{SEARCH_OVERLAY_TEXT.MIN_QUERY(MIN_QUERY_LENGTH)}</EmptyState>
          )}

          {isValidQuery && status === "loading" && (
            <LoadingText>{SEARCH_OVERLAY_TEXT.LOADING}</LoadingText>
          )}

          {isValidQuery && results.length === 0 && status !== "loading" && (
            <EmptyState>{SEARCH_OVERLAY_TEXT.EMPTY}</EmptyState>
          )}

          {isValidQuery &&
            results.map((r) => (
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

          {isValidQuery && (
            <ViewAllLink onClick={goToSearchPage}>{SEARCH_OVERLAY_TEXT.VIEW_ALL}</ViewAllLink>
          )}
        </Results>
      </Panel>
    </>
  );
}

export default SearchOverlay;
