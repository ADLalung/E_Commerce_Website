// frontend/src/app/page.tsx

export const dynamic = 'force-dynamic'; // Ensures Next.js fetches fresh data on every request

async function getProducts() {
    try {
        // Fetching from your local Node.js Express backend
        const res = await fetch('http://localhost:5000/api/products', {
            cache: 'no-store'
        });

        if (!res.ok) return [];
        return res.json();
    } catch (error) {
        console.error("Failed to fetch products:", error);
        return [];
    }
}

export default async function Home() {
    const products = await getProducts();

    return (
        <main className="relative min-h-screen bg-slate-950 overflow-hidden font-sans text-slate-100 p-8 md:p-16">

            {/* Background Gradient Orbs (Required to make the glass effect visible) */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* Header Section */}
                <header className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            Premium Store
                        </h1>
                        <p className="text-slate-400 text-lg max-w-2xl">
                            Discover our latest collection.
                        </p>
                    </div>

                    {/* Minimalist Cart Button */}
                    <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full backdrop-blur-md transition-all text-sm font-medium self-center md:self-end shadow-lg shadow-black/20">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        Cart (0)
                    </button>
                </header>

                {/* Product Grid */}
                {products.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-16 bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl">
                        <p className="text-slate-300 text-xl font-medium">Your store is empty.</p>
                        <p className="text-slate-500 mt-2">Add some products to your PostgreSQL database to see them here.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product: any) => (
                            <div
                                key={product.id}
                                className="group relative flex flex-col justify-between bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/10 hover:border-white/20"
                            >
                                <div>
                                    <h2 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-300 transition-colors">
                                        {product.name}
                                    </h2>
                                    <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                                        {product.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between mt-auto pt-5 border-t border-white/10">
                                    <span className="text-2xl font-bold text-white">
                                        ${parseFloat(product.price).toFixed(2)}
                                    </span>

                                    {/* Glassmorphism Action Button */}
                                    <button className="px-5 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all backdrop-blur-md shadow-lg active:scale-95">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}