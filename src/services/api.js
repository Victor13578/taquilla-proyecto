
const API_URL = import.meta.env.VITE_API_URL;

async function procesarRespuesta(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.mensaje || "Error al consultar la API"
    );
  }

  return data;
}

export async function apiGet(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  return procesarRespuesta(response);
}

export async function apiPost(endpoint, body) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return procesarRespuesta(response);
}