'use server'

import { db } from "@/app/lib/db";
import { ProdukRepository } from "@/app/persistence/repository/ProdukRepository";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduk(formData: FormData) {
    const dbconn = await db.getConnection();
    const produkRepository = new ProdukRepository(dbconn);

    try {
        await produkRepository.insert({
            nama: formData.get('nama') as string,
            harga: Number(formData.get('harga')),
            stok: Number(formData.get('stok')),
            kategori: formData.get('kategori') as string,
            diskon: Number(formData.get('diskon'))
        });

        revalidatePath('/');
    } finally {
        dbconn.release();
    }

    redirect('/');
}

export async function updateProduk(id: number, formData: FormData) {
    const dbconn = await db.getConnection();
    const produkRepository = new ProdukRepository(dbconn);

    try {
        await produkRepository.update(id, {
            nama: formData.get('nama') as string,
            harga: Number(formData.get('harga')),
            stok: Number(formData.get('stok')),
            kategori: formData.get('kategori') as string,
            diskon: Number(formData.get('diskon'))
        });

        revalidatePath('/');
    } finally {
        dbconn.release();
    }

    redirect('/');
}

export async function deleteProduk(id: number) {
    const dbconn = await db.getConnection();
    const produkRepository = new ProdukRepository(dbconn);

    try {
        await produkRepository.delete(id);
        revalidatePath('/');
    } finally {
        dbconn.release();
    }
}
