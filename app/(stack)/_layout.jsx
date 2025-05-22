import React from "react";
import { Slot , useRouter } from "expo-router";
import { useAuth } from "../../src/provider/AuthProvider";
import { UserProvider } from "../../src/provider/UserProvider";

export default function StackLayout() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated]);

  return (
    <UserProvider>
      <Slot />
    </UserProvider>
  );
}
