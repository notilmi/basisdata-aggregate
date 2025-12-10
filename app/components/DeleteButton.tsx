'use client'

import { deleteProduk } from "../actions/produkActions";

export function DeleteButton({ id }: { id: number }) {
    const handleDelete = async () => {
        if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
            await deleteProduk(id);
        }
    };

    return (
        <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
            Hapus
        </button>
    );
}

