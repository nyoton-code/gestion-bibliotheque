
"use client";

import { useEffect, useState } from "react";
import type { Livre } from "@/lib/api";

interface BookFormProps {
  livre: Livre | null;
  onClose: () => void;
  onSubmit: (data: {
    titre: string;
    auteur: string;
    prix: number;
    quantite: number;
  }) => Promise<void>;
}

const fields = [
  { name: "titre", label: "Title", type: "text" },
  { name: "auteur", label: "Author", type: "text" },
  { name: "prix", label: "Price (DH)", type: "number" },
  { name: "quantite", label: "Quantity", type: "number" },
] as const;

type FormData = {
  titre: string;
  auteur: string;
  prix: string;
  quantite: string;
};

const emptyForm: FormData = {
  titre: "",
  auteur: "",
  prix: "",
  quantite: "",
};

export default function BookForm({
  livre,
  onClose,
  onSubmit,
}: BookFormProps) {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(
      livre
        ? {
            titre: livre.titre,
            auteur: livre.auteur,
            prix: String(livre.prix),
            quantite: String(livre.quantite),
          }
        : emptyForm
    );
  }, [livre]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      await onSubmit({
        titre: form.titre.trim(),
        auteur: form.auteur.trim(),
        prix: Number(form.prix),
        quantite: Number(form.quantite),
      });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <h2 className="mb-6 text-lg font-semibold">
          {livre ? "Edit book" : "Add a book"}
        </h2>

        <div className="space-y-4">
          {fields.map((field) => (
            <label
              key={field.name}
              className="block text-sm font-medium"
            >
              {field.label}

              <input
                required
                type={field.type}
                min={field.type === "number" ? "0" : undefined}
                step={field.name === "prix" ? "0.01" : "1"}
                value={form[field.name]}
                onChange={(e) =>
                  setForm({ ...form, [field.name]: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#e9e8e2] px-3 py-2.5 text-sm outline-none focus:border-[#68745b]"
              />
            </label>
          ))}
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        )}

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#e9e8e2] px-4 py-2.5 text-sm"
          >
            Cancel
          </button>

          <button
            disabled={saving}
            className="rounded-lg bg-[#68745b] px-4 py-2.5 text-sm text-white disabled:opacity-50"
          >
            {saving ? "Saving..." : livre ? "Save changes" : "Add book"}
          </button>
        </div>
      </form>
    </div>
  );
}
