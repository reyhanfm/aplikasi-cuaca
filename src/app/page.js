import WeatherCard from "./components/WeatherCard";

async function getCuacaAwal() {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
  const kotaDefault = "Jakarta";
  
  try {
    const res = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${kotaDefault}&days=3&lang=id`,
      { cache: 'no-store' }
    );
    return await res.json();
  } catch (error) {
    console.error("Gagal mengambil data awal di server:", error);
    return null;
  }
}

export default async function Home() {
  const dataCuacaJakarta = await getCuacaAwal();

  return <WeatherCard dataAwal={dataCuacaJakarta} />;
}