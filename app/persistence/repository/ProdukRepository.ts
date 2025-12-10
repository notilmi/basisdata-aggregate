import mysql from "mysql2/promise";
import {Produk, ProdukWithDiscount} from "@/app/persistence/model/Produk";

export class ProdukRepository {
    db: mysql.Connection | mysql.PoolConnection;

    constructor(
        db: mysql.Connection | mysql.PoolConnection
    ) {
        this.db = db;
    }

    async findAll(): Promise<ProdukWithDiscount[]> {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT id,
                   nama,
                   harga,
                   stok,
                   kategori,
                   diskon,
                   (harga - (harga * diskon / 100)) AS hargaSetelahDiskon
            FROM produk`);
        return rows.map(row => ({
            id: row.id,
            nama: row.nama,
            harga: row.harga,
            stok: row.stok,
            kategori: row.kategori,
            diskon: row.diskon,
            hargaSetelahDiskon: row.hargaSetelahDiskon
        }));
    }

    async findHargaIsAboveAndKategori(minHarga: number, kategori: string): Promise<ProdukWithDiscount[]> {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT 
                id, 
                nama, 
                harga, 
                stok, 
                kategori, 
                diskon, 
                (harga - (harga * diskon / 100)) AS hargaSetelahDiskon
            FROM produk
            WHERE harga > ?
              AND kategori = ?`, [minHarga, kategori]);
        return rows.map(row => ({
            id: row.id,
            nama: row.nama,
            harga: row.harga,
            stok: row.stok,
            kategori: row.kategori,
            diskon: row.diskon,
            hargaSetelahDiskon: row.hargaSetelahDiskon
        }));
    }

    async insert(produk: Omit<Produk, 'id'>): Promise<number> {
        const [result] = await this.db.execute<mysql.ResultSetHeader>(`
            INSERT INTO produk (nama, harga, stok, kategori, diskon)
            VALUES (?, ?, ?, ?, ?)`, [
            produk.nama,
            produk.harga,
            produk.stok,
            produk.kategori,
            produk.diskon
        ]);
        return result.insertId;
    }

    async findById(id: number): Promise<ProdukWithDiscount | null> {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT id, nama, harga, stok, kategori, diskon, (harga - (harga * diskon / 100)) AS hargaSetelahDiskon
            FROM produk
            WHERE id = ?`, [id]);

        if (rows.length === 0) return null;

        const row = rows[0];
        return {
            id: row.id,
            nama: row.nama,
            harga: row.harga,
            stok: row.stok,
            kategori: row.kategori,
            diskon: row.diskon,
            hargaSetelahDiskon: row.hargaSetelahDiskon
        };
    }

    async update(id: number, produk: Omit<Produk, 'id'>): Promise<boolean> {
        const [result] = await this.db.execute<mysql.ResultSetHeader>(`
            UPDATE produk
            SET nama     = ?,
                harga    = ?,
                stok     = ?,
                kategori = ?,
                diskon   = ?
            WHERE id = ?`, [
            produk.nama,
            produk.harga,
            produk.stok,
            produk.kategori,
            produk.diskon,
            id
        ]);
        return result.affectedRows > 0;
    }

    async delete(id: number): Promise<boolean> {
        const [result] = await this.db.execute<mysql.ResultSetHeader>(`
            DELETE
            FROM produk
            WHERE id = ?`, [id]);
        return result.affectedRows > 0;
    }

    async getStatistics() {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT COUNT(*)          as totalProduk,
                   SUM(stok)         as totalStok,
                   AVG(harga)        as avgHarga,
                   MAX(harga)        as maxHarga,
                   MIN(harga)        as minHarga,
                   SUM(harga * stok) as nilaiInventory
            FROM produk
        `);
        return rows[0];
    }
}