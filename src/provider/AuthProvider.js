import React, { createContext, useContext, useState, useEffect } from "react";
import * as SecureStore from "expo-secure-store";
import * as AuthSession from "expo-auth-session";
import { oauthConfig, discovery } from "../config";
import { getAccessToken } from "../services/authentication";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const isAuthenticated = !!accessToken;

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: oauthConfig.clientId,
      scopes: oauthConfig.scopes,
      redirectUri: oauthConfig.redirectUri,
      usePKCE: oauthConfig.usePKCE,
    },
    discovery,
  );

  useEffect(() => {
    (async () => {
      const saved = await SecureStore.getItemAsync("accessToken");
      if (saved) setAccessToken(saved);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (response?.type === "success" && response.params.code) {
        try {
          console.log("OAuth response:", response);
          const tokenRes = await getAccessToken(
            response.params.code,
            request.codeVerifier,
          );
          console.log("Token received:", tokenRes);
          setAccessToken(tokenRes.access_token);
          await SecureStore.setItemAsync("accessToken", tokenRes.access_token);
        } catch (err) {
          console.error("Erreur échange code→token", err);
        }
      }
    })();
  }, [response]);

  const login = () => {
    if (!request) {
      console.warn("AuthRequest pas encore prêt");
      return;
    }
    promptAsync({ useProxy: false });
  };

  const logout = async () => {
    setAccessToken(null);
    await SecureStore.deleteItemAsync("accessToken");
  };

  return (
    <AuthContext.Provider
      value={{ accessToken, isAuthenticated, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
