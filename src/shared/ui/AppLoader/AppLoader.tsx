import { Wrapper, Text } from "./AppLoader.styled";

type Props = {
  text?: string;
};

export function AppLoader({ text = "NEWSHA loading..." }: Props) {
  return (
    <Wrapper>
      <Text>{text}</Text>
    </Wrapper>
  );
}
