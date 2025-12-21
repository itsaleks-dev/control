import { Wrapper, Title, Text, ActionButton } from "./ErrorState.styled";

type Props = {
  title?: string;
  description?: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = "Щось пішло не так",
  description = "Спробуйте оновити сторінку",
  onRetry,
}: Props) {
  return (
    <Wrapper>
      <Title>{title}</Title>
      <Text>{description}</Text>

      {onRetry && <ActionButton onClick={onRetry}>Спробувати ще раз</ActionButton>}
    </Wrapper>
  );
}
