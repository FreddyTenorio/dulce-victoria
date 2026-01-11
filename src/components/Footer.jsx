"use client"; // Ahora es un Client Component porque usa datos dinámicos
import { useEffect, useState } from 'react';
import { Instagram, Facebook, MapPin, Phone, Twitter, Youtube, Video } from 'lucide-react';

export default function Footer() {
  const [socials, setSocials] = useState([]);

  useEffect(() => {
    // Pedimos las redes a la base de datos
    fetch('/api/socials')
      .then(res => res.json())
      .then(data => {
        // Solo mostramos las que estén activas (is_active: true)
        setSocials(data.filter(s => s.is_active));
      })
      .catch(err => console.error(err));
  }, []);

  // Función para elegir el ícono según el nombre
  const getIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes('instagram')) return <Instagram />;
    if (n.includes('facebook')) return <Facebook />;
    if (n.includes('tiktok')) return <span className="font-bold text-lg">Tk</span>; // Lucide no tiene TikTok nativo en versiones viejas, usamos texto o video
    if (n.includes('twitter') || n.includes('x')) return <Twitter />;
    if (n.includes('youtube')) return <Youtube />;
    return <Video />; // Ícono por defecto
  };

  return (
    <footer className="bg-pink-600 text-white mt-auto">
      <div className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Columna 1: Marca */}
        <div>
          <h3 className="text-2xl font-bold mb-2">Dulce Victoria 🍰</h3>
          <p className="text-pink-100 text-sm">
            Pastelería artesanal hecha con amor para tus momentos más dulces.
          </p>
        </div>

        {/* Columna 2: Contacto */}
        <div className="flex flex-col items-center md:items-start gap-2 text-sm">
          <h4 className="font-bold text-lg mb-1">Contáctanos</h4>
          <p className="flex items-center gap-2">
            <MapPin size={16} /> Lima, Perú
          </p>
          <p className="flex items-center gap-2">
            <Phone size={16} /> +51 922 468 534
          </p>
        </div>

        {/* Columna 3: Redes Dinámicas */}
        <div className="flex flex-col items-center md:items-end">
          <h4 className="font-bold text-lg mb-2">Síguenos</h4>
          <div className="flex gap-4">
            {socials.map((social) => (
              <a 
                key={social.id}
                href={social.url}
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-pink-200 transition-colors bg-pink-700/30 p-2 rounded-full hover:bg-pink-700"
                title={social.name}
              >
                {getIcon(social.name)}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-pink-700 text-center p-4 text-xs text-pink-200">
        © {new Date().getFullYear()} Dulce Victoria. Todos los derechos reservados.
      </div>
    </footer>
  );
}