import { Wrapper, Text } from "./AppLoader.styled";

type Props = {
  text?: string;
  fullscreen?: boolean;
};

export function AppLoader({ text = "NEWSHA loading...", fullscreen }: Props) {
  return (
    <Wrapper $fullscreen={fullscreen}>
      <Text>{text}</Text>
    </Wrapper>
  );
}
