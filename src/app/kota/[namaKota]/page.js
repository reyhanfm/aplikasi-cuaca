import Link from 'next/link';
import { getIconDinamis } from '@/app/utils/getIcon';

// Fungsi mengambil data cuaca detail (termasuk data jam-jaman)
async function getDetailCuaca(kota) {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${kota}&days=1&lang=id`,
      { cache: 'no-store' }
    );
    return await res.json();
  } catch (error) {
    console.error("Gagal mengambil detail cuaca:", error);
    return null;
  }
}

// Next.js otomatis mengirimkan 'params' ke dalam fungsi ini
export default async function HalamanDetailKota({ params }) {
  const { namaKota } = await params;
  const data = await getDetailCuaca(namaKota);

  if (!data || data.error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white p-6">
        <p className="text-xl font-semibold mb-4">Kota &quot;{decodeURIComponent(namaKota)}&quot; tidak ditemukan.</p>
        <Link href="/" className="px-4 py-2 bg-blue-600 rounded-xl hover:bg-blue-700 transition">
          Kembali ke Beranda
        </Link>
      </main>
    );
  }

  // Mengambil data jam-jaman untuk hari ini (6 jam pertama)
  const jamJaman = data.forecast.forecastday[0].hour.slice(0, 6);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-indigo-900 to-slate-900 p-6 text-white">
      <div className="w-full max-w-md bg-white/10 p-6 rounded-3xl backdrop-blur-xl border border-white/20 shadow-2xl">
        
        {/* Tombol Kembali */}
        <Link href="/" className="text-sm text-blue-300 hover:text-blue-100 flex items-center gap-1 mb-6 transition">
          ← Kembali ke Beranda
        </Link>

        <h1 className="text-3xl font-bold text-center mb-1">{data.location.name}</h1>
        <p className="text-center text-slate-300 text-sm mb-6">{data.location.region}, {data.location.country}</p>

        <div className="border-t border-white/10 pt-4">
          <p className="text-sm font-semibold mb-4 text-blue-200 text-center">Prakiraan Cuaca Jam-jaman</p>
          
          {/* List Cuaca Per Jam */}
          <div className="space-y-3">
            {jamJaman.map((jam, index) => {
              const waktuJam = jam.time.split(' ')[1];
              
              return (
                <div key={index} className="flex items-center justify-between bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                  <span className="font-medium">{waktuJam}</span>
                  
                  <div className="flex items-center gap-3">
                    {/* Menggunakan ikon Lucide dinamis berdasarkan code dan is_day */}
                    {getIconDinamis(jam.condition.code, jam.is_day === 0, "w-6 h-6")}
                    
                    <span className="text-xs text-slate-300 capitalize">{jam.condition.text}</span>
                  </div>

                  <span className="font-bold">{Math.round(jam.temp_c)}°C</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </main>
  );
}