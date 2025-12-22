import type React from "react";

export type ModalSize = "xs" | "sm" | "md" | "lg" | "xl" | "fullscreen";
export type ModalCloseReason = "backdrop" | "escape" | "button" | "programmatic";
export type ModalAnimation = "fade" | "scale" | "slide-up" | "slide-right";

export type ModalBaseProps = {
  id: string;
  title?: string;
  subTitle?: string;
  content?: React.ReactNode | null;
  size?: ModalSize;
  animation?: ModalAnimation;
  closable?: boolean;
  backdropClosable?: boolean;
  scrollbarLock?: boolean;
  closeOnEscape?: boolean;

  onOpen?: () => void;
  onClose?: (reason: ModalCloseReason) => void;
};

export type ModalProps = ModalBaseProps & {
  actions?: Array<{
    label: string;
    onClick: () => void;
    variant?: "primary" | "secondary" | "danger" | "ghost";
  }>;
};

export type ModalState = {
  isOpen: boolean;
};
