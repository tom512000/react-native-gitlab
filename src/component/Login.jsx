import React from "react";
import { Button } from "react-native";
import { useAuth } from "../provider/AuthProvider";

export default function Login() {
  const { login } = useAuth();

  return <Button title="Connexion GitLab" onPress={login} />;
}
