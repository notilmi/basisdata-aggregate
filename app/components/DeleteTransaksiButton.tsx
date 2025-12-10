'use client'

import { deleteTransaksi } from "@/app/actions/transaksiActions"

export function DeleteTransaksiButton({ id }: { id: number }) {
    const handleDelete = async () => {
        if (!confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
            return
        }

        try {
            await deleteTransaksi(id)
        } catch (error) {
            console.error('Error deleting transaction:', error)
            alert('Terjadi kesalahan')
        }
    }

    return (
        <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
            Hapus
        </button>
    )
}

