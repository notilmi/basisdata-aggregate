-- Achmad Ilmi Al Akbar - 3MIA --

CREATE TABLE IF NOT EXISTS produk (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(255) NOT NULL,
    harga DECIMAL(10, 2) NOT NULL,
    stok INT NOT NULL DEFAULT 0,
    kategori VARCHAR(255),
    diskon DECIMAL(5, 2) DEFAULT 0.00
)