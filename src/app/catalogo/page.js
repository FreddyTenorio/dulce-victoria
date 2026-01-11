"use client";
import { useEffect, useState, useRef } from 'react';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CatalogoPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Cargamos productos
  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        // Filtramos solo los productos activos (is_active: true)
        const activeProducts = data.filter(p => p.is_active !== false);
        setProducts(activeProducts);
        setLoading(false);
      });
  }, []);

  // Función para agrupar productos por categoría
  const groupedProducts = products.reduce((acc, product) => {
    const category = product.category || 'Varios';
    if (!acc[category]) acc[category] = [];
    acc[category].push(product);
    return acc;
  }, {});

  // Orden de categorías preferido (puedes cambiarlo)
  const categoryOrder = ['Tortas', 'Bocaditos', 'Postres'];
  const sortedCategories = Object.keys(groupedProducts).sort((a, b) => {
    return categoryOrder.indexOf(a) - categoryOrder.indexOf(b);
  });

  return (
    <div className="min-h-screen bg-pink-50/30 font-sans pb-20">
      
      {/* Header */}
      <header className="bg-white shadow-sm py-8 mb-8 sticky top-0 z-30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-2">
            Dulce Victoria 🍰
          </h1>
          <p className="text-gray-500 uppercase tracking-widest text-sm">Pastelería Artesanal</p>
        </div>
      </header>

      <div className="container mx-auto px-4 space-y-12">
        {loading ? (
          <div className="text-center py-20 text-gray-500">Horneando el catálogo...</div>
        ) : (
          sortedCategories.map((category) => (
            <CategorySection 
              key={category} 
              title={category} 
              products={groupedProducts[category]} 
              onOpenModal={setSelectedProduct}
            />
          ))
        )}
      </div>

      {/* MODAL GLOBAL */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}

// COMPONENTE INTERNO DEL CARRUSEL (Para no crear otro archivo)
function CategorySection({ title, products, onOpenModal }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = 350; // Cuánto desliza
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section>
      <div className="flex justify-between items-end mb-6 px-2">
        <h2 className="text-3xl font-bold text-gray-800 border-l-4 border-pink-500 pl-4">
          {title}
        </h2>
        
        {/* Botones de navegación (Solo aparecen si hay muchos productos) */}
        {products.length > 3 && (
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')} 
              className="p-2 rounded-full bg-white border border-gray-200 hover:bg-pink-50 text-gray-600 hover:text-pink-600 transition-colors shadow-sm"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2 rounded-full bg-white border border-gray-200 hover:bg-pink-50 text-gray-600 hover:text-pink-600 transition-colors shadow-sm"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}
      </div>

      {/* Contenedor Scrollable */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide px-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Ocultar scrollbar nativo
      >
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onOpenModal={onOpenModal}
          />
        ))}
      </div>
    </section>
  );
}