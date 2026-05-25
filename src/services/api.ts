import { DDDResponse } from "../types/DDDResponses";

export async function buscarDDD(
  ddd: string
): Promise<DDDResponse> {
  
  const response = await fetch(
    `https://brasilapi.com.br/api/ddd/v1/${ddd}`
  );

  if (!response.ok) {
    throw new Error("DDD não encontrado");
  }

  const data: DDDResponse = await response.json();
  data.cities = data.cities.sort((a, b) => a.localeCompare(b, "pt-BR", { sensitivity: "base" }));

  return data;
}