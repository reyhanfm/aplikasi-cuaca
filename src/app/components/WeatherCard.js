'use client';

import Link from 'next/link';
import { useState } from 'react';
import { getIconDinamis } from '../utils/getIcon';

export default function WeatherCard({ dataAwal }) {
  const [kota, setKota] = useState('');
  const [dataCuaca, setDataCuaca] = useState(dataAwal);
  const [loading, setLoading] = useState(false);

  const cariCuaca = async (e) => {
    e.preventDefault();
    if (!kota) return;

    setLoading(true);
    const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
    
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${kota}&days=3&lang=id`
      );
      const data = await res.json();
      setDataCuaca(data);
    } catch (error) {
      console.error("Gagal mengambil data cuaca:", error);
    } finally {
      setLoading(false);
    }
  };

  const ambilLokasiOtomatis = () => {
    if (!navigator.geolocation) {
      alert("Browser kamu tidak mendukung fitur deteksi lokasi.");
      return;
    }

    setLoading(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

        try {
          const res = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${lat},${lon}&days=3&lang=id`
          );
          const data = await res.json();
          setDataCuaca(data);
          setKota(''); 
        } catch (error) {
          console.error("Gagal mengambil cuaca berdasarkan lokasi:", error);
          alert("Gagal mengambil data cuaca untuk lokasi kamu.");
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setLoading(false);
        console.error("Error Geolocation:", error);
        alert("Gagal mendapatkan lokasi. Pastikan izin lokasi di browser sudah diaktifkan.");
      }
    );
  };

  const getBackgroundWarna = () => {
    if (!dataCuaca || dataCuaca.error) return "from-blue-400 to-blue-600";
    
    const code = dataCuaca.current.condition.code;
    const isMalam = dataCuaca.current.is_day === 0;

    console.log("Kode Cuaca Saat Ini:", code, "Teks:", dataCuaca.current.condition.text);

    if (isMalam) return "from-indigo-950 to-slate-900"; 

    if (code === 1030 || code === 1135 || code === 1147 || [1237, 1261, 1264].includes(code)) {
      return "from-slate-600 to-zinc-800"; 
    }
    
    const teksLower = dataCuaca.current.condition.text.toLowerCase();
    if (teksLower.includes('sand') || teksLower.includes('dust') || teksLower.includes('storm')) {
      return "from-amber-700 to-yellow-800"; 
    }

    if (
      (code >= 1063 && code <= 1087) || 
      (code >= 1180 && code <= 1225) || 
      (code >= 1240 && code <= 1252) ||
      (code >= 1273 && code <= 1282)
    ) {
      return "from-slate-500 to-slate-700"; 
    }
    
    if (code === 1003 || code === 1006 || code === 1009) {
      return "from-blue-500 to-slate-400"; 
    }
    
    if (code === 1000) {
      return "from-orange-400 to-amber-600"; 
    }
    
    return "from-blue-400 to-blue-600"; 
  };

  return (
    <main className={`flex min-h-screen flex-col items-center justify-center p-6 text-white bg-linear-to-br ${getBackgroundWarna()} transition-colors duration-500`}>
      <div className="w-full max-w-md text-center">
        <h1 className="text-4xl font-bold mb-2 font-sans tracking-wide drop-shadow-md">
          Pantau Cuaca 🌤️
        </h1>
        <p className="text-blue-100 mb-8">Cek kondisi cuaca kota-kota di dunia</p>

        <div className="bg-white/20 p-6 rounded-3xl backdrop-blur-xl shadow-2xl border border-white/30 text-white text-left">
          {/* Form Pencarian */}
          <form onSubmit={cariCuaca} className="flex gap-2 mb-6">
            <input
              type="text"
              placeholder="Masukkan nama kota... (misal: London)"
              value={kota}
              onChange={(e) => setKota(e.target.value)}
              className="flex-1 px-4 py-2 rounded-xl bg-white/20 border border-white/10 placeholder-blue-100 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            
            <button
              type="button"
              onClick={ambilLokasiOtomatis}
              disabled={loading}
              className="px-3 bg-white/20 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/30 transition active:scale-95 text-xl"
              title="Gunakan Lokasi Saya"
            >
              📍
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-white text-slate-800 font-semibold rounded-xl hover:bg-opacity-90 transition active:scale-95"
            >
              {loading ? 'Loading...' : 'Cari'}
            </button>
          </form>

          {/* Tampilan Data Cuaca */}
          {dataCuaca && !dataCuaca.error ? (
            <div className="text-center">
              <h2 className="text-2xl font-bold hover:text-blue-200 transition">
                 <Link href={`/kota/${encodeURIComponent(dataCuaca.location.name)}`}>
                   {dataCuaca.location.name} 🔗
                 </Link>
               </h2>
              <p className="text-blue-100 text-sm">{dataCuaca.location.country}</p>
              
              <div className="flex items-center justify-center my-4">
                {/* Ikon Utama sudah pakai Lucide secara dinamis */}
                {getIconDinamis(dataCuaca.current.condition.code, dataCuaca.current.is_day === 0, "w-20 h-20 object-contain")}
                
                <span className="text-6xl font-extrabold ml-4">
                  {Math.round(dataCuaca.current.temp_c)}°C
                </span>
              </div>

              <p className="text-xl font-medium capitalize">
                {dataCuaca.current.condition.text}
              </p>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10 text-sm">
                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-blue-100">Kelembaban</p>
                  <p className="font-bold text-lg">{dataCuaca.current.humidity}%</p>
                </div>
                <div className="bg-white/10 p-3 rounded-xl">
                  <p className="text-blue-100">Kecepatan Angin</p>
                  <p className="font-bold text-lg">{dataCuaca.current.wind_kph} km/h</p>
                </div>
              </div>

              {/* Komponen Ramalan Cuaca 3 Hari */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-sm font-semibold mb-3 text-blue-100">Ramalan Cuaca 3 Hari ke Depan</p>
                <div className="grid grid-cols-3 gap-3">
                  {dataCuaca.forecast.forecastday.map((hari, index) => {
                    const namaHari = new Date(hari.date).toLocaleDateString('id-ID', { weekday: 'long' });
                    
                    return (
                      <div key={index} className="bg-white/10 p-3 rounded-xl text-center flex flex-col items-center justify-between">
                        <p className="text-xs text-blue-200 font-medium">
                          {index === 0 ? 'Hari Ini' : namaHari}
                        </p>
                        
                        {/* Ikon Ramalan 3 Hari sudah pakai Lucide secara dinamis */}
                        <div className="my-2">
                          {getIconDinamis(hari.day.condition.code, false, "w-10 h-10 mx-auto")}
                        </div>

                        <p className="text-xs font-semibold">{Math.round(hari.day.avgtemp_c)}°C</p>
                        <p className="text-[10px] text-blue-200 mt-1 line-clamp-1 capitalize">
                          {hari.day.condition.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          ) : dataCuaca?.error ? (
            <p className="text-center text-red-200 font-medium">Kota tidak ditemukan, coba kota lain!</p>
          ) : (
            <p className="text-center text-blue-100 py-6">Silakan cari kota untuk melihat cuaca.</p>
          )}
        </div>
      </div>
    </main>
  );
}