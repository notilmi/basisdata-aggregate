import mysql from "mysql2/promise";
import { Transaksi, TransaksiWithProduct, ProductRevenue } from "@/app/persistence/model/Transaksi";

export class TransaksiRepository {
    db: mysql.Connection;

    constructor(db: mysql.Connection) {
        this.db = db;
    }

    async findAll(): Promise<TransaksiWithProduct[]> {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT 
                t.id,
                t.jumlah_beli,
                t.produk_id,
                t.total_harga,
                t.transaction_date,
                t.status,
                p.nama as nama_produk,
                p.harga as harga_satuan
            FROM transaksi t
            JOIN produk p ON t.produk_id = p.id
            ORDER BY t.transaction_date DESC
        `);
        return rows.map(row => ({
            id: row.id,
            jumlah_beli: row.jumlah_beli,
            produk_id: row.produk_id,
            total_harga: row.total_harga,
            transaction_date: row.transaction_date,
            status: row.status,
            nama_produk: row.nama_produk,
            harga_satuan: row.harga_satuan
        }));
    }

    async findById(id: number): Promise<Transaksi | null> {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT id, jumlah_beli, produk_id, total_harga, transaction_date, status
            FROM transaksi
            WHERE id = ?
        `, [id]);

        if (rows.length === 0) {
            return null;
        }

        const row = rows[0];
        return {
            id: row.id,
            jumlah_beli: row.jumlah_beli,
            produk_id: row.produk_id,
            total_harga: row.total_harga,
            transaction_date: row.transaction_date,
            status: row.status
        };
    }

    async insert(transaksi: Omit<Transaksi, 'id' | 'transaction_date'>): Promise<number> {
        const [result] = await this.db.execute<mysql.ResultSetHeader>(`
            INSERT INTO transaksi (jumlah_beli, produk_id, total_harga, status)
            VALUES (?, ?, ?, ?)
        `, [
            transaksi.jumlah_beli,
            transaksi.produk_id,
            transaksi.total_harga,
            transaksi.status
        ]);
        return result.insertId;
    }

    async update(id: number, transaksi: Omit<Transaksi, 'id' | 'transaction_date'>): Promise<void> {
        await this.db.execute(`
            UPDATE transaksi
            SET jumlah_beli = ?, produk_id = ?, total_harga = ?, status = ?
            WHERE id = ?
        `, [
            transaksi.jumlah_beli,
            transaksi.produk_id,
            transaksi.total_harga,
            transaksi.status,
            id
        ]);
    }

    async deleteById(id: number): Promise<void> {
        await this.db.execute(`
            DELETE FROM transaksi
            WHERE id = ?
        `, [id]);
    }

    async getStatistics(): Promise<{
        total_pendapatan: number;
        rata_rata_pembelian: number;
        total_transaksi: number;
    }> {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT 
                SUM(total_harga) as total_pendapatan,
                AVG(jumlah_beli) as rata_rata_pembelian,
                COUNT(*) as total_transaksi
            FROM transaksi
        `);

        const row = rows[0];
        return {
            total_pendapatan: row.total_pendapatan || 0,
            rata_rata_pembelian: row.rata_rata_pembelian || 0,
            total_transaksi: row.total_transaksi || 0
        };
    }

    async getProductRevenue(): Promise<ProductRevenue[]> {
        const [rows] = await this.db.execute<mysql.RowDataPacket[]>(`
            SELECT 
                p.id as produk_id,
                p.nama as nama_produk,
                SUM(t.total_harga) as total_pendapatan,
                SUM(t.jumlah_beli) as total_terjual
            FROM transaksi t
            JOIN produk p ON t.produk_id = p.id
            GROUP BY p.id, p.nama
            ORDER BY total_pendapatan DESC
        `);

        return rows.map(row => ({
            produk_id: row.produk_id,
            nama_produk: row.nama_produk,
            total_pendapatan: row.total_pendapatan,
            total_terjual: row.total_terjual
        }));
    }
}

