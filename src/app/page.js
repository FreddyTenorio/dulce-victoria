"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// IMPORTANTE: Ahora importamos la imagen con su nuevo nombre
import splashImage from './pastel-carga.png'; 

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/catalogo');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 via-white to-pink-100 flex flex-col justify-center items-center text-center p-6">
      
      <div className="animate-in fade-in zoom-in duration-700 flex flex-col items-center">
        
        {/* IMAGEN DE CARGA (PASTEL) */}
        <div className="relative w-40 h-40 bg-white rounded-full shadow-2xl mb-8 animate-bounce duration-2000 overflow-hidden border-4 border-white ring-4 ring-pink-100">
           <Image 
             src={splashImage} 
             alt="Cargando Dulce Victoria" 
             fill
             className="object-cover"
             priority
           />
        </div>

        <h1 className="text-5xl font-bold text-pink-600 mb-2 tracking-tight">
          Dulce Victoria
        </h1>
        
        <p className="text-gray-500 font-medium tracking-widest uppercase text-sm mb-8">
          Pastelería Artesanal
        </p>

        <p className="text-gray-600 text-lg italic mb-8">
          &quot;Horneando momentos dulces para ti...&quot;
        </p>

        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin"></div>
          <span className="text-xs text-gray-400">Cargando catálogo</span>
        </div>

      </div>
    </div>
  );
}