
"use client";

import { useState } from "react";
import { Search, Pencil, Trash2, Plus } from "lucide-react";
import type { Livre } from "@/lib/api";

interface Props {
  livres: Livre[];
  onAdd: () => void;
  onEdit: (livre: Livre) => void;
  onDelete: (id: number) => void;
}

const columns = [
  { label: "Title", value: (book: Livre) => book.titre },
  { label: "Author", value: (book: Livre) => book.auteur },
  { label: "Price", value: (book: Livre) => `${Number(book.prix).toFixed(2)} DH` },
  { label: "Quantity", value: (book: Livre) => book.quantite },
];

export default function BooksTable({
  livres,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  const [search, setSearch] = useState("");

  const filteredBooks = livres.filter(
    (book) =>
      book.titre.toLowerCase().includes(search.toLowerCase()) ||
      book.auteur.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="rounded-xl border border-[#e9e8e2] bg-white">
      <div className="flex items-center justify-between border-b p-5">
        <h3 className="font-semibold">Books</h3>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 rounded-lg bg-[#68745b] px-4 py-2 text-sm text-white"
        >
          <Plus size={16} />
          Add book
        </button>
      </div>

      <div className="p-5">
        <div className="flex max-w-sm items-center gap-2 rounded-lg border px-3 py-2">
          <Search size={17} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books..."
            className="w-full text-sm outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#faf9f6] text-gray-500">
            <tr>
              {columns.map((column) => (
                <th key={column.label} className="p-4">
                  {column.label}
                </th>
              ))}
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id} className="border-t">
                {columns.map((column) => (
                  <td key={column.label} className="p-4">
                    {column.value(book)}
                  </td>
                ))}

                <td className="p-4">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => onEdit(book)} aria-label="Edit">
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => onDelete(book.id)}
                      aria-label="Delete"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredBooks.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="p-6 text-center text-gray-500"
                >
                  No books found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
