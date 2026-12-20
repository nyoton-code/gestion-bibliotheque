import { error } from "console";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Livre {
  id: number;
  titre: string;
  auteur: string;
  prix: number;
  quantite: number;
  created_at: string;
  updated_at: string;
}

export async function getLivres(): Promise<Livre[]> {
  const response = await fetch(`${API_URL}/livres`);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les livres.");
  }

  return response.json();
}

export async function createLivre(data: {
  titre: string;
  auteur: string;
  prix: number;
  quantite: number;
}): Promise<Livre> {
  const response = await fetch(`${API_URL}/livres`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Impossible d'ajouter le livre.");
  }

  return response.json();
}



export async function updateLivre(
  id: number,
  data: {
    titre: string;
    auteur: string;
    prix: number;
    quantite: number;
  }
): Promise<Livre> {
  const response = await fetch(`${API_URL}/livres/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Impossible de modifier le livre.");
  }

  return response.json();
}


export async function deleteLivre(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/livres/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Impossible de supprimer le livre.");
  }
}