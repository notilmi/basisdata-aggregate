import {db} from "@/app/lib/db";
import {TransaksiRepository} from "@/app/persistence/repository/TransaksiRepository";
import Link from "next/link";
import {Navbar} from "../components/Navbar";
import {DeleteTransaksiButton} from "../components/DeleteTransaksiButton";
import {formatIdr} from "@/app/lib/currency";

export default async function TransaksiPage() {
    const dbconn = await db.getConnection();
    const transaksiRepository = new TransaksiRepository(dbconn);

    const transaksiList = await transaksiRepository.findAll();
    const stats = await transaksiRepository.getStatistics();
    const productRevenue = await transaksiRepository.getProductRevenue();

    return (
        <>
            <Navbar/>
            <div className="container mx-auto p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">Daftar Transaksi</h1>
                    <Link
                        href="/transaksi/create"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Tambah Transaksi
                    </Link>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-white p-4 rounded border border-gray-300">
                        <p className="text-gray-600 text-sm">Total Pendapatan</p>
                        <p className="text-2xl font-bold">
                            Rp {Math.round(stats.total_pendapatan || 0).toLocaleString()}
                        </p>
                    </div>
                    <div className="bg-white p-4 rounded border border-gray-300">
                        <p className="text-gray-600 text-sm">Rata-rata Pembelian</p>
                        <p className="text-2xl font-bold">
                            {stats.rata_rata_pembelian} item
                        </p>
                    </div>
                    <div className="bg-white p-4 rounded border border-gray-300">
                        <p className="text-gray-600 text-sm">Total Transaksi</p>
                        <p className="text-2xl font-bold">{stats.total_transaksi}</p>
                    </div>
                </div>

                {/* Product Revenue Table */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-3">Pendapatan per Produk</h2>
                    <div className="bg-white rounded  overflow-hidden border border-gray-300">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left">Produk</th>
                                <th className="px-4 py-2 text-right">Total Terjual</th>
                                <th className="px-4 py-2 text-right">Total Pendapatan</th>
                            </tr>
                            </thead>
                            <tbody>
                            {productRevenue.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="px-4 py-8 text-center text-gray-500">
                                        Belum ada data pendapatan
                                    </td>
                                </tr>
                            ) : (
                                productRevenue.map((revenue) => (
                                    <tr key={revenue.produk_id} className="hover:bg-gray-50">
                                        <td className="px-4 py-2">{revenue.nama_produk}</td>
                                        <td className="px-4 py-2 text-right">{revenue.total_terjual}</td>
                                        <td className="px-4 py-2 text-right">
                                            Rp {Math.round(revenue.total_pendapatan).toLocaleString()}
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Transaction List */}
                <div>
                    <h2 className="text-xl font-bold mb-3">Semua Transaksi</h2>
                    <div className="bg-white rounded  overflow-hidden border border-gray-300">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2">ID</th>
                                <th className="px-4 py-2 text-left">Produk</th>
                                <th className="px-4 py-2 text-right">Harga Satuan</th>
                                <th className="px-4 py-2 text-center">Jumlah</th>
                                <th className="px-4 py-2 text-right">Total Harga</th>
                                <th className="px-4 py-2 text-center">Status</th>
                                <th className="px-4 py-2 text-center">Tanggal</th>
                                <th className="px-4 py-2 text-center">Aksi</th>
                            </tr>
                            </thead>
                            <tbody>
                            {transaksiList.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                                        Belum ada transaksi
                                    </td>
                                </tr>
                            ) : (
                                transaksiList.map((transaksi) => (
                                    <tr key={transaksi.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-2 text-center">{transaksi.id}</td>
                                        <td className="px-4 py-2">{transaksi.nama_produk}</td>
                                        <td className="px-4 py-2 text-right">
                                            {formatIdr(transaksi.harga_satuan)}
                                        </td>
                                        <td className="px-4 py-2 text-center">{transaksi.jumlah_beli}</td>
                                        <td className="px-4 py-2 text-right">
                                            {formatIdr(Math.round(transaksi.total_harga))}
                                        </td>
                                        <td className="px-4 py-2 text-center">
                                                <span className={`px-2 py-1 rounded text-xs ${
                                                    transaksi.status === 'completed'
                                                        ? 'bg-green-100 text-green-800'
                                                        : transaksi.status === 'pending'
                                                            ? 'bg-yellow-100 text-yellow-800'
                                                            : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {transaksi.status}
                                                </span>
                                        </td>
                                        <td className="px-4 py-2 text-center">
                                            {new Date(transaksi.transaction_date).toLocaleDateString('id-ID')}
                                        </td>
                                        <td className="px-4 py-2">
                                            <div className="flex gap-2 justify-center">
                                                <Link
                                                    href={`/transaksi/edit/${transaksi.id}`}
                                                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                                                >
                                                    Edit
                                                </Link>
                                                <DeleteTransaksiButton id={transaksi.id}/>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

