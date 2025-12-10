'use client'

import { ProdukWithDiscount } from "@/app/persistence/model/Produk";
import { useEffect, useState } from "react";

interface ProductComboboxProps {
    products: ProdukWithDiscount[];
}

export function ProductCombobox({ products }: ProductComboboxProps) {
    const [selectedProduct, setSelectedProduct] = useState<ProdukWithDiscount | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        if (selectedProduct) {
            const calculatedTotal = selectedProduct.hargaSetelahDiskon * quantity;
            setTotal(calculatedTotal);
        } else {
            setTotal(0);
        }
    }, [selectedProduct, quantity]);

    const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const productId = Number(e.target.value);
        const product = products.find(p => p.id === productId);
        setSelectedProduct(product || null);
        setQuantity(1);
    };

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value);
        setQuantity(value);
    };

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-gray-700 mb-2 font-medium">Pilih Produk *</label>
                <select
                    name="produk_id"
                    required
                    value={selectedProduct?.id || ''}
                    onChange={handleProductChange}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">-- Pilih Produk --</option>
                    {products.map((produk) => (
                        <option key={produk.id} value={produk.id} disabled={produk.stok === 0}>
                            {produk.nama} - Rp {Math.round(produk.hargaSetelahDiskon).toLocaleString()}
                            {produk.diskon > 0 && ` (Diskon ${produk.diskon}%)`}
                            {produk.stok === 0 ? ' - STOK HABIS' : ` - Stok: ${produk.stok}`}
                        </option>
                    ))}
                </select>
            </div>

            {selectedProduct && (
                <div className="bg-blue-50 p-5 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-lg mb-4 text-blue-900">Detail Produk</h3>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-white p-3 rounded">
                            <p className="text-gray-600 text-sm mb-1">Nama Produk</p>
                            <p className="font-semibold">{selectedProduct.nama}</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                            <p className="text-gray-600 text-sm mb-1">Kategori</p>
                            <p className="font-semibold">{selectedProduct.kategori}</p>
                        </div>
                        <div className="bg-white p-3 rounded">
                            <p className="text-gray-600 text-sm mb-1">Harga Satuan</p>
                            <p className="font-semibold text-green-600">
                                Rp {Math.round(selectedProduct.hargaSetelahDiskon).toLocaleString()}
                            </p>
                            {selectedProduct.diskon > 0 && (
                                <p className="text-xs text-gray-500 line-through">
                                    Rp {selectedProduct.harga.toLocaleString()}
                                </p>
                            )}
                        </div>
                        <div className="bg-white p-3 rounded">
                            <p className="text-gray-600 text-sm mb-1">Stok Tersedia</p>
                            <p className="font-semibold text-blue-600">{selectedProduct.stok} unit</p>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2 font-medium">Jumlah Beli *</label>
                        <input
                            type="number"
                            name="jumlah_beli"
                            required
                            min="1"
                            max={selectedProduct.stok}
                            value={quantity}
                            onChange={handleQuantityChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {quantity > selectedProduct.stok && (
                            <p className="text-red-500 text-sm mt-1">⚠ Jumlah melebihi stok tersedia!</p>
                        )}
                        {quantity < 1 && (
                            <p className="text-red-500 text-sm mt-1">⚠ Jumlah minimal 1</p>
                        )}
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border-2 border-green-300">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-gray-700 text-sm mb-1">Total Harga</p>
                                <p className="text-xs text-gray-500">
                                    {quantity} × Rp {Math.round(selectedProduct.hargaSetelahDiskon).toLocaleString()}
                                </p>
                            </div>
                            <p className="text-3xl font-bold text-green-700">
                                Rp {Math.round(total).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {!selectedProduct && (
                <div className="bg-gray-50 p-4 rounded border border-gray-200 text-center text-gray-500">
                    Silakan pilih produk terlebih dahulu
                </div>
            )}
        </div>
    );
}

