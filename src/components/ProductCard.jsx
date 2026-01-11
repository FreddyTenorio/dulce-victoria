"use client";
import Image from "next/image";
import { Eye } from 'lucide-react';

export default function ProductCard({ product, onOpenModal }) {
  return (
    // CAMBIO: Usamos min-w-70 y w-70 (que equivalen a 280px)
    <div className="min-w-70 w-70 md:w-80 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col snap-start">
      
      {/* Imagen */}
      <div className="relative h-56 w-full bg-gray-100 group">
        <Image 
          src={product.image_url} 
          alt={product.title} 
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-pink-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {product.category}
        </span>
      </div>
      
      {/* Info - CAMBIO: flex-grow por grow */}
      <div className="p-5 flex flex-col grow">
        <h3 className="text-xl font-bold text-gray-800 mb-1 truncate">{product.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block">Precio</span>
            <span className="text-2xl font-bold text-gray-900">S/ {product.price}</span>
          </div>
          
          <button 
            onClick={() => onOpenModal(product)}
            className="bg-gray-900 hover:bg-pink-600 text-white p-3 rounded-full transition-colors shadow-lg group"
            title="Ver Detalles"
          >
            <Eye size={20} className="group-hover:scale-110 transition-transform"/>
          </button>
        </div>
      </div>
    </div>
  );
}