import { makeRedirectUri } from "expo-auth-session";

export const oauthConfig = {
  clientId: "f3c3e6c43d77cf5e0e6b3022ffd18a9825d437495e47f0f4320ac1150db2d258",
  scopes: ["api"],
  redirectUri: makeRedirectUri({
    scheme: "myapp",
  }),
  usePKCE: true,
  api: "https://iut-info.univ-reims.fr/gitlab/api/v4/",
};

export const discovery = {
  authorizationEndpoint:
    "https://iut-info.univ-reims.fr/gitlab/oauth/authorize",
  tokenEndpoint: "https://iut-info.univ-reims.fr/gitlab/oauth/token",
  issuer: "https://iut-info.univ-reims.fr/gitlab",
  userInfoEndpoint: "https://iut-info.univ-reims.fr/gitlab/api/v4/user",
};

export const apiBase = "https://iut-info.univ-reims.fr/gitlab/api/v4";
