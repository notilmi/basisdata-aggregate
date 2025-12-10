import Link from "next/link"

export function Navbar() {
    return (
        <nav className="border-b border-stone-300">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <Link href="/" className="text-2xl font-bold">
                        Inventory System
                    </Link>
                    <div className="flex gap-6">
                        <Link
                            href="/"
                            className="hover:text-blue-500 transition-colors"
                        >
                            Produk
                        </Link>
                        <Link
                            href="/transaksi"
                            className="hover:text-blue-500 transition-colors"
                        >
                            Transaksi
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

