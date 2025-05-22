import { oauthConfig } from "../config";

export async function getUser(token) {
  const res = await fetch(`${oauthConfig.api}user`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
}

export async function getProjects(token, page = 1, perPage = 20) {
  const res = await fetch(
    `${oauthConfig.api}projects?membership=true&page=${page}&per_page=${perPage}&statistics=true`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  const total = res.headers.get("x-total");
  return {
    data: await res.json(),
    total: Number(total),
  };
}

export async function getProjectDetails(token, id) {
  const res = await fetch(`${oauthConfig.api}projects/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.json();
}
