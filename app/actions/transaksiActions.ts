'use server'

import { db } from "@/app/lib/db"
import { TransaksiRepository } from "@/app/persistence/repository/TransaksiRepository"
import { ProdukRepository } from "@/app/persistence/repository/ProdukRepository"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createTransaksi(formData: FormData) {
    const produk_id = parseInt(formData.get('produk_id') as string)
    const jumlah_beli = parseInt(formData.get('jumlah_beli') as string)
    const status = formData.get('status') as string

    const dbconn = await db.getConnection()
    const transaksiRepository = new TransaksiRepository(dbconn)
    const produkRepository = new ProdukRepository(dbconn)

    // Get product to calculate total price
    const produk = await produkRepository.findById(produk_id)
    if (!produk) {
        throw new Error('Produk tidak ditemukan')
    }

    // Calculate price after discount
    const harga_setelah_diskon = produk.harga - (produk.harga * produk.diskon / 100)
    const total_harga = harga_setelah_diskon * jumlah_beli

    // Check stock availability
    if (produk.stok < jumlah_beli) {
        throw new Error('Stok tidak mencukupi')
    }

    // Update stock
    await produkRepository.update(produk_id, {
        ...produk,
        stok: produk.stok - jumlah_beli
    })

    // Insert transaction
    await transaksiRepository.insert({
        produk_id,
        jumlah_beli,
        total_harga,
        status
    })

    revalidatePath('/transaksi')
    redirect('/transaksi')
}

export async function updateTransaksi(id: number, formData: FormData) {
    const produk_id = parseInt(formData.get('produk_id') as string)
    const jumlah_beli = parseInt(formData.get('jumlah_beli') as string)
    const status = formData.get('status') as string

    const dbconn = await db.getConnection()
    const transaksiRepository = new TransaksiRepository(dbconn)
    const produkRepository = new ProdukRepository(dbconn)

    // Get old transaction to restore stock
    const oldTransaksi = await transaksiRepository.findById(id)
    if (!oldTransaksi) {
        throw new Error('Transaksi tidak ditemukan')
    }

    // Get old product to restore its stock
    const oldProduk = await produkRepository.findById(oldTransaksi.produk_id)
    if (oldProduk) {
        await produkRepository.update(oldTransaksi.produk_id, {
            ...oldProduk,
            stok: oldProduk.stok + oldTransaksi.jumlah_beli
        })
    }

    // Get new product
    const newProduk = await produkRepository.findById(produk_id)
    if (!newProduk) {
        throw new Error('Produk tidak ditemukan')
    }

    // Calculate new price
    const harga_setelah_diskon = newProduk.harga - (newProduk.harga * newProduk.diskon / 100)
    const total_harga = harga_setelah_diskon * jumlah_beli

    // Check stock
    if (newProduk.stok < jumlah_beli) {
        throw new Error('Stok tidak mencukupi')
    }

    // Update new product stock
    await produkRepository.update(produk_id, {
        ...newProduk,
        stok: newProduk.stok - jumlah_beli
    })

    // Update transaction
    await transaksiRepository.update(id, {
        produk_id,
        jumlah_beli,
        total_harga,
        status
    })

    revalidatePath('/transaksi')
    redirect('/transaksi')
}

export async function deleteTransaksi(id: number) {
    const dbconn = await db.getConnection()
    const transaksiRepository = new TransaksiRepository(dbconn)
    const produkRepository = new ProdukRepository(dbconn)

    // Get transaction to restore stock
    const transaksi = await transaksiRepository.findById(id)
    if (transaksi) {
        const produk = await produkRepository.findById(transaksi.produk_id)
        if (produk) {
            await produkRepository.update(transaksi.produk_id, {
                ...produk,
                stok: produk.stok + transaksi.jumlah_beli
            })
        }
    }

    await transaksiRepository.deleteById(id)

    revalidatePath('/transaksi')
}

