-- Achmad Ilmi Al Akbar - 3MIA --

CREATE TABLE IF NOT EXISTS transaksi (
    id INT PRIMARY KEY AUTO_INCREMENT,
    jumlah_beli INT NOT NULL,
    produk_id INT NOT NULL,
    total_harga DECIMAL(10, 2) NOT NULL,
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL,
    FOREIGN KEY (produk_id) REFERENCES produk(id)
)