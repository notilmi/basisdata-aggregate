import mysql, {type ConnectionOptions, type Pool} from "mysql2/promise";

const access: ConnectionOptions = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
};

class DatabaseConnection {
    private static instance: DatabaseConnection;
    private pool: Pool;

    private constructor() {
        this.pool = mysql.createPool({
            ...access,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }

    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    async getConnection(): Promise<mysql.PoolConnection> {
        return await this.pool.getConnection();
    }

    getPool(): Pool {
        return this.pool;
    }
}

const db = DatabaseConnection.getInstance();

export {db, type DatabaseConnection};
