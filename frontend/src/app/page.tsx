
"use client";

import { useEffect, useState } from "react";
import { BookOpen, Layers, Users, Wallet } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCard from "@/components/Statescard";
import BooksTable from "@/components/BooksTable";
import BookForm from "@/components/Bookform";

import {
  getLivres,
  createLivre,
  updateLivre,
  deleteLivre,
  type Livre,
} from "@/lib/api";

type BookData = {
  titre: string;
  auteur: string;
  prix: number;
  quantite: number;
};

export default function Dashboard() {
  const [livres, setLivres] = useState<Livre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingLivre, setEditingLivre] = useState<Livre | null>(null);

  async function loadLivres() {
    try {
      setError("");
      const data = await getLivres();
      setLivres(data);
    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLivres();
  }, []);

  async function handleSubmit(data: BookData) {
    if (editingLivre) {
      await updateLivre(editingLivre.id, data);
    } else {
      await createLivre(data);
    }

    setShowForm(false);
    setEditingLivre(null);
    await loadLivres();
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Are you sure you want to delete this book?")) {
      return;
    }

    try {
      await deleteLivre(id);
      await loadLivres();
    } catch {
      setError("Unable to delete this book.");
    }
  }

  function openAddForm() {
    setEditingLivre(null);
    setShowForm(true);
  }

  function openEditForm(livre: Livre) {
    setEditingLivre(livre);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingLivre(null);
  }

  const totalCopies = livres.reduce(
    (total, livre) => total + livre.quantite,
    0
  );

  const totalAuthors = new Set(
    livres.map((livre) => livre.auteur.toLowerCase().trim())
  ).size;

  const inventoryValue = livres.reduce(
    (total, livre) => total + Number(livre.prix) * livre.quantite,
    0
  );

  const stats = [
    { title: "Total books", value: livres.length, icon: BookOpen },
    { title: "Total copies", value: totalCopies, icon: Layers },
    { title: "Total authors", value: totalAuthors, icon: Users },
    { title: "Inventory value (DH)", value: Math.round(inventoryValue), icon: Wallet },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f6f2]">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="space-y-8 p-8">
          <section className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-[#85877f]">Overview</p>
              <h1 className="mt-1 text-2xl font-semibold text-[#252820]">
                Library overview
              </h1>
            </div>

            <button
              onClick={openAddForm}
              className="rounded-lg bg-[#68745b] px-4 py-2.5 text-sm font-medium text-white"
            >
              + Add new book
            </button>
          </section>

          {error && (
            <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatsCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
              />
            ))}
          </section>

          {loading ? (
            <div className="rounded-xl border border-[#e9e8e2] bg-white p-12 text-center text-sm text-[#85877f]">
              Loading books...
            </div>
          ) : (
            <BooksTable
              livres={livres}
              onAdd={openAddForm}
              onEdit={openEditForm}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>

      {showForm && (
        <BookForm
          livre={editingLivre}
          onClose={closeForm}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}


