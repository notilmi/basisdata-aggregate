import {db} from "@/app/lib/db";
import {ProdukRepository} from "@/app/persistence/repository/ProdukRepository";
import Link from "next/link";
import { DeleteButton } from "./components/DeleteButton";
import { Navbar } from "./components/Navbar";
import {formatIdr} from "@/app/lib/currency";

export default async function Home() {
    const dbconn = await db.getConnection();
    const produkRepository = new ProdukRepository(dbconn);

    const produkList = await produkRepository.findAll();
    const stats = await produkRepository.getStatistics();

    dbconn.release();

    return (
        <>
            <Navbar />
            <div className="container mx-auto p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Daftar Produk</h1>
                    <Link
                        href="/create"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Tambah Produk
                    </Link>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-4 rounded border border-stone-300">
                        <p className="text-gray-600 text-sm">Total Produk</p>
                        <p className="text-2xl font-bold">{stats.totalProduk}</p>
                    </div>
                    <div className="bg-white p-4 rounded border border-stone-300">
                        <p className="text-gray-600 text-sm">Total Stok</p>
                        <p className="text-2xl font-bold">{stats.totalStok}</p>
                    </div>
                    <div className="bg-white p-4 rounded border border-stone-300">
                        <p className="text-gray-600 text-sm">Rata-rata Harga</p>
                        <p className="text-2xl font-bold">Rp {Math.round(stats.avgHarga).toLocaleString()}</p>
                    </div>
                    <div className="bg-white p-4 rounded border border-stone-300">
                        <p className="text-gray-600 text-sm">Nilai Inventory</p>
                        <p className="text-2xl font-bold">Rp {Math.round(stats.nilaiInventory).toLocaleString()}</p>
                    </div>
                </div>

                <div className="bg-white rounded overflow-hidden">
                    <table className="w-full border border-stone-300">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left">ID</th>
                                <th className="px-4 py-2 text-left">Nama</th>
                                <th className="px-4 py-2 text-left">Kategori</th>
                                <th className="px-4 py-2 text-right">Harga</th>
                                <th className="px-4 py-2 text-right">Diskon (%)</th>
                                <th className="px-4 py-2 text-right">Harga Setelah Diskon</th>
                                <th className="px-4 py-2 text-right">Stok</th>
                                <th className="px-4 py-2 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {produkList.map((produk) => (
                                <tr key={produk.id}>
                                    <td className="px-4 py-2">{produk.id}</td>
                                    <td className="px-4 py-2">{produk.nama}</td>
                                    <td className="px-4 py-2">{produk.kategori}</td>
                                    <td className="px-4 py-2 text-right">{formatIdr(produk.harga)}</td>
                                    <td className="px-4 py-2 text-right">{produk.diskon}%</td>
                                    <td className="px-4 py-2 text-right">{formatIdr(Math.round(produk.hargaSetelahDiskon))}</td>
                                    <td className="px-4 py-2 text-right">{produk.stok}</td>
                                    <td className="px-4 py-2 text-center">
                                        <Link
                                            href={`/edit/${produk.id}`}
                                            className="text-blue-500 hover:text-blue-700 mr-3"
                                        >
                                            Edit
                                        </Link>
                                        <DeleteButton id={produk.id} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
