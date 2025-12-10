export interface Transaksi {
    id: number;
    jumlah_beli: number;
    produk_id: number;
    total_harga: number;
    transaction_date: Date;
    status: string;
}

export interface TransaksiWithProduct extends Transaksi {
    nama_produk: string;
    harga_satuan: number;
}

export interface ProductRevenue {
    produk_id: number;
    nama_produk: string;
    total_pendapatan: number;
    total_terjual: number;
}

