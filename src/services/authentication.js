import { oauthConfig, discovery } from "../config";

export async function getAccessToken(code, verifier) {
  const params = new URLSearchParams({
    grant_type: "authorization_code",
    client_id: oauthConfig.clientId,
    code,
    redirect_uri: oauthConfig.redirectUri,
    code_verifier: verifier,
  });

  const response = await fetch(discovery.tokenEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Token request failed: ${response.status} ${errorBody}`);
  }

  const json = await response.json();
  return json;
}
