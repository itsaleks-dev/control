import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { initializeApp } from "./initializeApp";

import { selectSessionLoaded } from "@/features/auth/model";

import { AppLoader } from "@/shared";

interface Props {
  children: React.ReactNode;
}

export function AppBootstrap({ children }: Props) {
  const dispatch = useAppDispatch();
  const sessionLoaded = useAppSelector(selectSessionLoaded);

  useEffect(() => {
    dispatch(initializeApp());
  }, [dispatch]);

  if (!sessionLoaded) {
    return <AppLoader fullscreen />;
  }

  return <>{children}</>;
}
