import { LOGO_TEXT as T } from "./Logo.text";

import { MainLogo, Tagline } from "./Logo.styled";

export function Logo() {
  return (
    <MainLogo>
      <img src="/logo/logo_newsha.svg" alt="NEWSHA" />
      <Tagline>{T.SUBLOGO}</Tagline>
    </MainLogo>
  );
}
