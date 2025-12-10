import { db } from "@/app/lib/db";
import { ProdukRepository } from "@/app/persistence/repository/ProdukRepository";
import { updateProduk } from "@/app/actions/produkActions";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/app/components/Navbar";

export default async function EditPage({ params }: { params: { id: string } }) {
    const dbconn = await db.getConnection();
    const produkRepository = new ProdukRepository(dbconn);

    const produk = await produkRepository.findById(Number(params.id));
    dbconn.release();

    if (!produk) {
        notFound();
    }

    const updateProdukWithId = updateProduk.bind(null, produk.id);

    return (
        <>
            <Navbar />
            <div className="container mx-auto p-6 max-w-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Edit Produk</h1>
                    <Link href="/" className="text-blue-500 hover:text-blue-700">
                        Kembali
                    </Link>
                </div>

                <form action={updateProdukWithId} className="bg-white p-6 rounded shadow">
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Nama Produk</label>
                        <input
                            type="text"
                            name="nama"
                            required
                            defaultValue={produk.nama}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Kategori</label>
                        <input
                            type="text"
                            name="kategori"
                            required
                            defaultValue={produk.kategori}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Harga</label>
                        <input
                            type="number"
                            name="harga"
                            required
                            min="0"
                            step="0.01"
                            defaultValue={produk.harga}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Stok</label>
                        <input
                            type="number"
                            name="stok"
                            required
                            min="0"
                            defaultValue={produk.stok}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Diskon (%)</label>
                        <input
                            type="number"
                            name="diskon"
                            required
                            min="0"
                            max="100"
                            defaultValue={produk.diskon}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Update
                    </button>
                </form>
            </div>
        </>
    );
}
