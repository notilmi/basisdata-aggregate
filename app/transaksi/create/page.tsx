import { createTransaksi } from "@/app/actions/transaksiActions";
import { db } from "@/app/lib/db";
import { ProdukRepository } from "@/app/persistence/repository/ProdukRepository";
import Link from "next/link";
import { Navbar } from "@/app/components/Navbar";

export default async function CreateTransaksiPage() {
    const dbconn = await db.getConnection();
    const produkRepository = new ProdukRepository(dbconn);
    const products = await produkRepository.findAll();

    return (
        <>
            <Navbar />
            <div className="container mx-auto p-6 max-w-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Tambah Transaksi</h1>
                    <Link href="/transaksi" className="text-blue-500 hover:text-blue-700">
                        Kembali
                    </Link>
                </div>

                <form action={createTransaksi} className="bg-white p-6 rounded border border-gray-300">
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Produk</label>
                        <select
                            name="produk_id"
                            required
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        >
                            <option value="">Pilih Produk</option>
                            {products.map((product) => (
                                <option key={product.id} value={product.id}>
                                    {product.nama} - Rp {product.harga.toLocaleString()} (Stok: {product.stok})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Jumlah Beli</label>
                        <input
                            type="number"
                            name="jumlah_beli"
                            required
                            min="1"
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2">Status</label>
                        <select
                            name="status"
                            required
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        >
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                            Simpan
                        </button>
                        <Link
                            href="/transaksi"
                            className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </>
    );
}

