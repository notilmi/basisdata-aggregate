export interface Produk {
    id: number;
    nama: string;
    harga: number;
    stok: number;
    kategori: string;
    diskon: number;
}

export interface ProdukWithDiscount extends Produk {
    hargaSetelahDiskon: number;
}