import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  CloudSnow, 
  CloudFog, 
  Wind,
  Moon
} from 'lucide-react';

export function getIconDinamis(code, isMalam = false, className = "w-8 h-8") {
  const codeNum = Number(code);

  // 1. Jika Malam Hari & Cerah/Berawan Sebagian
  if (isMalam && (codeNum === 1000 || codeNum === 1003)) {
    return <Moon className={`${className} text-indigo-200 animate-pulse`} />;
  }

  // 2. Kelompok Cerah / Sunny (1000)
  if (codeNum === 1000) {
    return <Sun className={`${className} text-amber-400 animate-spin-slow`} style={{ animation: 'spin 20s linear infinite' }} />;
  }

  // 3. Kelompok Berawan (1003, 1006, 1009)
  if ([1003, 1006, 1009].includes(codeNum)) {
    return <Cloud className={`${className} text-slate-300`} />;
  }

  // 4. Kelompok Kabut / Asap / Haze (1030, 1135, 1147)
  if ([1030, 1135, 1147].includes(codeNum)) {
    return <CloudFog className={`${className} text-slate-400`} />;
  }

  // 5. Kelompok Hujan (1063, 1180 - 1201, 1240 - 1246)
  if ((codeNum >= 1063 && codeNum <= 1072) || (codeNum >= 1180 && codeNum <= 1201) || (codeNum >= 1240 && codeNum <= 1246)) {
    return <CloudRain className={`${className} text-blue-300`} />;
  }

  // 6. Kelompok Badai Petir (1087, 1273 - 1282)
  if (codeNum === 1087 || (codeNum >= 1273 && codeNum <= 1282)) {
    return <CloudLightning className={`${className} text-yellow-400`} />;
  }

  // 7. Kelompok Salju / Hujan Es
  if ((codeNum >= 1210 && codeNum <= 1225) || (codeNum >= 1255 && codeNum <= 1264)) {
    return <CloudSnow className={`${className} text-blue-100`} />;
  }

  // 8. Kelompok Ekstrem (Badai Pasir / Debu / Angin Kencang)
  return <Wind className={`${className} text-amber-200`} />;
}