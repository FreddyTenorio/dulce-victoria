"use client";
import { useState } from 'react';
import Image from 'next/image';
import { X, MessageCircle, Edit3, ArrowRight, MapPin } from 'lucide-react';

export default function ProductModal({ product, onClose }) {
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [customNote, setCustomNote] = useState('');

  if (!product) return null;

  const PHONE_NUMBER = "51922468534"; 

  // --- SOLUCIÓN MATEMÁTICA PARA EMOJIS ---
  // Al usar códigos, no importa el idioma de tu laptop, siempre saldrán bien.
  const E_HOLA   = String.fromCodePoint(0x1F44B); // 👋
  const E_PASTEL = String.fromCodePoint(0x1F370); // 🍰
  const E_DINERO = String.fromCodePoint(0x1F4B0); // 💰
  const E_PIN    = String.fromCodePoint(0x1F4CD); // 📍
  const E_NOTA   = String.fromCodePoint(0x1F4DD); // 📝

  const trackOrder = async () => {
    try {
      await fetch('/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          product_name: product.title, 
          category: product.category 
        })
      });
    } catch (e) {
      console.error("Error stats", e);
    }
  };

  const openWhatsApp = (message) => {
    // encodeURIComponent es OBLIGATORIO para que los saltos de línea y emojis viajen bien
    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleStandardOrder = async () => {
    await trackOrder();
    
    // Usamos .join('\n') para asegurar saltos de línea limpios
    const message = [
      `Hola *Dulce Victoria* ${E_HOLA}, deseo realizar el siguiente pedido:`,
      "",
      `${E_PASTEL} *Producto:* ${product.title}`,
      `${E_DINERO} *Precio Base:* S/ ${product.price}`,
      "",
      `${E_PIN} *Entrega:*`,
      "Mi dirección para cotizar el delivery es:",
      "_(Escribe aquí tu dirección)_",
      "",
      "Quedo a la espera de la confirmación y el total."
    ].join('\n');

    openWhatsApp(message);
  };

  const handleCustomOrder = async () => {
    if (!customNote.trim()) {
      alert("Por favor escribe qué cambios te gustaría realizar.");
      return;
    }
    
    await trackOrder();

    const message = [
      `Hola *Dulce Victoria* ${E_HOLA}, deseo cotizar una personalización:`,
      "",
      `${E_PASTEL} *Producto:* ${product.title}`,
      `${E_NOTA} *Detalles:* ${customNote}`,
      "",
      `${E_PIN} *Entrega:*`,
      "Mi dirección para cotizar el delivery es:",
      "_(Escribe aquí tu dirección)_",
      "",
      "Quedo a la espera del precio final."
    ].join('\n');

    openWhatsApp(message);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative max-h-[90vh] md:max-h-none overflow-y-auto">
        
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white text-gray-600 transition-colors">
          <X size={24} />
        </button>

        <div className="w-full md:w-1/2 relative h-64 md:h-auto bg-gray-100">
          <Image 
            src={product.image_url} 
            alt={product.title} 
            fill 
            className="object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col">
          <span className="text-pink-600 font-bold text-sm tracking-widest uppercase mb-2">
            {product.category}
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mb-2 leading-tight">
            {product.title}
          </h2>
          
          <div className="text-3xl font-bold text-gray-900 mb-2">
            S/ {product.price}
          </div>

          <div className="bg-orange-50 text-orange-700 text-xs p-3 rounded-lg mb-6 flex gap-2 items-start">
             <MapPin size={16} className="shrink-0 mt-0.5"/>
             <p>El precio no incluye delivery. El costo de envío se coordinará por WhatsApp según tu ubicación.</p>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          {!isCustomizing ? (
            <div className="space-y-3 mt-auto">
              <button 
                onClick={handleStandardOrder}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] shadow-md"
              >
                <MessageCircle size={20} /> Pedir y Cotizar Envío
              </button>
              
              <button 
                onClick={() => setIsCustomizing(true)}
                className="w-full bg-pink-50 text-pink-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-pink-100 transition-colors border border-pink-100"
              >
                <Edit3 size={20} /> Personalizar (+ Costo)
              </button>
            </div>
          ) : (
            <div className="mt-auto bg-gray-50 p-4 rounded-xl border border-pink-100 animate-in slide-in-from-bottom-4">
              <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Edit3 size={16} className="text-pink-500"/> Tu Personalización
              </h4>
              <p className="text-xs text-gray-500 mb-3">
                Describe sabores, colores, dedicatorias o cambios.
              </p>
              <textarea 
                className="w-full p-3 border rounded-lg text-sm mb-3 focus:ring-2 focus:ring-pink-500 outline-none"
                rows="3"
                placeholder="Ej: Quiero que diga 'Feliz Cumpleaños' y que el glaseado sea azul..."
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
              />
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsCustomizing(false)}
                  className="px-4 py-2 text-gray-500 font-medium hover:bg-gray-200 rounded-lg text-sm transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleCustomOrder}
                  className="flex-1 bg-pink-600 text-white font-bold py-2 rounded-lg text-sm hover:bg-pink-700 flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  Enviar a WhatsApp <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}