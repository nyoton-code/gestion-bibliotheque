"use client";

import { useEffect, useState } from "react";
import {
  getLivres,
  createLivre,
  updateLivre,
  deleteLivre,
  Livre,
} from "@/lib/api";

const initialForm = {
  titre: "",
  auteur: "",
  prix: "",
  quantite: "",
};

export default function Home() {
  const [livres, setLivres] = useState<Livre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadLivres() {
    try {
      setLivres(await getLivres());
    } catch {
      setError("Impossible de charger les livres.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadLivres();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const data = {
      titre: form.titre,
      auteur: form.auteur,
      prix: Number(form.prix),
      quantite: Number(form.quantite),
    };

    try {
      if (editingId !== null) {
        await updateLivre(editingId, data);
      } else {
        await createLivre(data);
      }

      setForm(initialForm);
      setEditingId(null);
      await loadLivres();
    } catch {
      setError("Une erreur est survenue. Vérifiez les données.");
    }
  }

  function handleEdit(livre: Livre) {
    setEditingId(livre.id);
    setForm({
      titre: livre.titre,
      auteur: livre.auteur,
      prix: String(livre.prix),
      quantite: String(livre.quantite),
    });
  }

  async function handleDelete(id: number) {
    if (!confirm("Voulez-vous vraiment supprimer ce livre ?")) return;

    try {
      await deleteLivre(id);
      await loadLivres();
    } catch {
      setError("Impossible de supprimer le livre.");
    }
  }

  return (
    <main className="min-h-screen bg-stone-100 p-8 text-stone-900">
      <h1 className="text-3xl font-bold">BiblioDesk</h1>
      <p className="mb-8 text-stone-500">Gestion de votre bibliothèque</p>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">
          {editingId !== null ? "Modifier un livre" : "Ajouter un livre"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Titre"
            className="rounded-lg border p-3"
            value={form.titre}
            onChange={(e) => setForm({ ...form, titre: e.target.value })}
          />
          <input
            required
            placeholder="Auteur"
            className="rounded-lg border p-3"
            value={form.auteur}
            onChange={(e) => setForm({ ...form, auteur: e.target.value })}
          />
          <input
            required
            type="number"
            min="0"
            step="0.01"
            placeholder="Prix (DH)"
            className="rounded-lg border p-3"
            value={form.prix}
            onChange={(e) => setForm({ ...form, prix: e.target.value })}
          />
          <input
            required
            type="number"
            min="0"
            step="1"
            placeholder="Quantité"
            className="rounded-lg border p-3"
            value={form.quantite}
            onChange={(e) => setForm({ ...form, quantite: e.target.value })}
          />

          <div className="flex gap-3 sm:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-stone-900 px-5 py-3 text-white hover:bg-stone-700"
            >
              {editingId !== null ? "Enregistrer" : "Ajouter le livre"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(initialForm);
                }}
                className="rounded-lg border px-5 py-3"
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="border-b p-6">
          <h2 className="text-xl font-semibold">Liste des livres</h2>
          <p className="text-sm text-stone-500">{livres.length} livre(s)</p>
        </div>

        {loading ? (
          <p className="p-6">Chargement...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-stone-50 text-sm text-stone-500">
                <tr>
                  <th className="p-4">Titre</th>
                  <th className="p-4">Auteur</th>
                  <th className="p-4">Prix</th>
                  <th className="p-4">Quantité</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {livres.map((livre) => (
                  <tr key={livre.id} className="border-t">
                    <td className="p-4 font-medium">{livre.titre}</td>
                    <td className="p-4">{livre.auteur}</td>
                    <td className="p-4">{livre.prix} DH</td>
                    <td className="p-4">{livre.quantite}</td>
                    <td className="flex gap-2 p-4">
                      <button
                        onClick={() => handleEdit(livre)}
                        className="text-blue-700 hover:underline"
                      >
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(livre.id)}
                        className="text-red-600 hover:underline"
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}