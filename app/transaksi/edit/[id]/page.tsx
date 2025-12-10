import { updateTransaksi } from "@/app/actions/transaksiActions";
import { db } from "@/app/lib/db";
import { ProdukRepository } from "@/app/persistence/repository/ProdukRepository";
import { TransaksiRepository } from "@/app/persistence/repository/TransaksiRepository";
import Link from "next/link";
import { Navbar } from "@/app/components/Navbar";
import { notFound } from "next/navigation";

export default async function EditTransaksiPage({ params }: { params: { id: string } }) {
    const id = parseInt(params.id);

    const dbconn = await db.getConnection();
    const transaksiRepository = new TransaksiRepository(dbconn);
    const produkRepository = new ProdukRepository(dbconn);

    const transaksi = await transaksiRepository.findById(id);

    if (!transaksi) {
        notFound();
    }

    const products = await produkRepository.findAll();

    const updateTransaksiWithId = updateTransaksi.bind(null, id);

    return (
        <>
            <Navbar />
            <div className="container mx-auto p-6 max-w-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Edit Transaksi</h1>
                    <Link href="/transaksi" className="text-blue-500 hover:text-blue-700">
                        Kembali
                    </Link>
                </div>

                <form action={updateTransaksiWithId} className="bg-white p-6 rounded border border-gray-300">
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Produk</label>
                        <select
                            name="produk_id"
                            required
                            defaultValue={transaksi.produk_id}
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
                            defaultValue={transaksi.jumlah_beli}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2">Status</label>
                        <select
                            name="status"
                            required
                            defaultValue={transaksi.status}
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
                            Update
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

