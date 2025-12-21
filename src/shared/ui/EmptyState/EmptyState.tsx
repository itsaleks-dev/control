import { Wrapper, Title, Text } from "./EmptyState.styled";

type Props = {
  title?: string;
  description?: string;
};

export function EmptyState({
  title = "Нічого не знайдено",
  description = "Спробуйте змінити фільтри або пошук",
}: Props) {
  return (
    <Wrapper>
      <Title>{title}</Title>
      <Text>{description}</Text>
    </Wrapper>
  );
}
