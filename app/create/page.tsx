import { createProduk } from "../actions/produkActions";
import Link from "next/link";
import { Navbar } from "../components/Navbar";

export default function CreatePage() {
    return (
        <>
            <Navbar />
            <div className="container mx-auto p-6 max-w-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Tambah Produk</h1>
                    <Link href="/" className="text-blue-500 hover:text-blue-700">
                        Kembali
                    </Link>
                </div>

                <form action={createProduk} className="bg-white p-6 rounded shadow">
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Nama Produk</label>
                        <input
                            type="text"
                            name="nama"
                            required
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">Kategori</label>
                        <input
                            type="text"
                            name="kategori"
                            required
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
                            defaultValue="0"
                            className="w-full border border-gray-300 rounded px-3 py-2"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Simpan
                    </button>
                </form>
            </div>
        </>
    );
}
