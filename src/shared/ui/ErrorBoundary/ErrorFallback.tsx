import { Wrapper, Title, Text, ReloadButton } from './ErrorFallback.styled';

const TEXT = {
  title: 'Щось пішло не так',
  decription: 'Спробуйте оновити сторінку',
  button: 'Оновити',
} as const;

export function ErrorFallback() {
  return (
    <Wrapper>
      <Title>{TEXT.title}</Title>
      <Text>{TEXT.decription}</Text>
      <ReloadButton onClick={() => window.location.reload()}>{TEXT.button}</ReloadButton>
    </Wrapper>
  );
}
