import { CtxProvider } from "@/contexts/connectionContext";
import { Stack } from "expo-router";
import { useEffect } from "react";
export default function RootLayout() {
  return (
    <CtxProvider>
      <Stack screenOptions={{ headerShown: false, statusBarStyle: "light" }} />
    </CtxProvider>
  );
}
