import { Head, Link } from '@inertiajs/react';

export default function About() {
    return (
        <>
            <Head title="Tentang Proyek" />
            <div className="min-h-screen bg-gray-900 text-white flex flex-col p-6 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[120px] opacity-20"></div>
                    <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] bg-indigo-600 rounded-full blur-[120px] opacity-20"></div>
                </div>

                {/* Navigation */}
                <div className="relative z-20 mb-12 max-w-4xl mx-auto w-full pt-6">
                    <Link
                        href="/"
                        className="inline-flex items-center text-gray-300 hover:text-white transition group focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-md px-3 py-2 -ml-3"
                    >
                        <svg className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Kembali ke Beranda
                    </Link>
                </div>

                <div className="relative z-10 max-w-4xl mx-auto w-full space-y-12 pb-16">
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                            Tentang <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Proyek</span>
                        </h1>
                        <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                            <p>
                                Sistem Pakar Bola Voli ini dikembangkan menggunakan metode inferensi <strong>Forward Chaining</strong>. 
                                Sistem dirancang untuk menganalisis dan mendeteksi pelanggaran yang terjadi selama pertandingan bola voli. 
                                Dengan memilih serangkaian pernyataan mengenai fakta-fakta yang terjadi di lapangan, sistem akan 
                                mengolah informasi tersebut berdasarkan aturan-aturan (rules) yang telah didefinisikan untuk memberikan 
                                kesimpulan jenis pelanggaran yang terjadi secara akurat dan objektif.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tight border-b border-gray-700 pb-4">
                            Tim Pengembang
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                            {/* Placeholder for Team Members */}
                            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-800 transition">
                                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-lg">
                                    1
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">Muhammad Aidil B.J.</h3>
                            </div>
                            
                            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-800 transition">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-lg">
                                    2
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">Daffa Fakhir</h3>
                            </div>

                            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-gray-800 transition">
                                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-lg">
                                    3
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">Muh Akhlatul Ihsan A.</h3>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Footer */}
                <footer className="mt-auto relative z-20 w-full text-center py-6 border-t border-gray-800">
                    <p className="text-gray-500 text-sm">
                        Copyright &copy; 2026 Sistem Pakar Bola Voli
                    </p>
                </footer>
            </div>
        </>
    );
}
