"use client";
import { useState, useEffect } from 'react';
import Image from "next/image";
import { Trash2, Eye, EyeOff, Plus, Pencil, Layers, Package, BarChart3, Copy, Share2, Save } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [socials, setSocials] = useState([]); // ESTADO PARA REDES
  const [stats, setStats] = useState({ monthly: [], products: [], categories: [] });
  
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  
  // ESTADOS PARA NUEVA RED SOCIAL
  const [newSocialName, setNewSocialName] = useState('TikTok');
  const [newSocialUrl, setNewSocialUrl] = useState('');

  // DEFINIR FUNCIONES
  const fetchProducts = () => fetch('/api/products').then(res => res.json()).then(setProducts);
  const fetchCategories = () => fetch('/api/categories').then(res => res.json()).then(setCategories);
  const fetchStats = () => fetch('/api/stats').then(res => res.json()).then(setStats);
  const fetchSocials = () => fetch('/api/socials').then(res => res.json()).then(setSocials); // NUEVA FUNCIÓN

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchStats();
    fetchSocials(); // Cargamos redes al inicio
  }, []);

  // --- LOGICA PRODUCTOS ---
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target);
    if (editingProduct) {
      formData.append('id', editingProduct.id);
      await fetch('/api/products', { method: 'PUT', body: formData });
      alert('¡Producto actualizado!');
    } else {
      await fetch('/api/products', { method: 'POST', body: formData });
      alert('¡Producto creado!');
    }
    closeModal();
    setLoading(false);
    fetchProducts();
  };

  const openEditModal = (product) => { setEditingProduct(product); setShowModal(true); };
  const openCreateModal = () => { setEditingProduct(null); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditingProduct(null); };
  const toggleProductVisibility = async (id, currentStatus) => { await fetch('/api/products', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, is_active: !currentStatus }) }); fetchProducts(); };
  const deleteProduct = async (id) => { if(!confirm("¿Estás seguro?")) return; await fetch(`/api/products?id=${id}`, { method: 'DELETE' }); fetchProducts(); };

  // --- LOGICA CATEGORIAS ---
  const handleCategorySubmit = async (e) => { e.preventDefault(); await fetch('/api/categories', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: newCategory }) }); setNewCategory(''); fetchCategories(); };
  const deleteCategory = async (id) => { if(!confirm("¿Eliminar?")) return; await fetch(`/api/categories?id=${id}`, { method: 'DELETE' }); fetchCategories(); };

  // --- LOGICA REPORTES ---
  const copyReportToClipboard = () => {
    const reportText = `REPORTE MENSUAL - DULCE VICTORIA 🍰\nFecha: ${new Date().toLocaleDateString()}\n-----------------------------------\n1. RESUMEN DE VENTAS\n${stats.monthly.map(m => `- ${m.month?.trim() || 'Mes'}: ${m.count} pedidos`).join('\n')}\n2. TOP PRODUCTOS\n${stats.products.map(p => `- ${p.product_name}: ${p.count} pedidos`).join('\n')}`;
    navigator.clipboard.writeText(reportText);
    alert("¡Reporte copiado!");
  };

  // --- NUEVA LÓGICA REDES SOCIALES ---
  const handleSocialSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/socials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newSocialName, url: newSocialUrl })
    });
    setNewSocialUrl('');
    fetchSocials();
    alert('Red social agregada');
  };

  const toggleSocialVisibility = async (id, currentStatus) => {
    await fetch('/api/socials', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, is_active: !currentStatus })
    });
    fetchSocials();
  };

  const deleteSocial = async (id) => {
    if(!confirm("¿Borrar esta red social?")) return;
    await fetch(`/api/socials?id=${id}`, { method: 'DELETE' });
    fetchSocials();
  };

  const updateSocialUrl = async (id, newUrl) => {
    await fetch('/api/socials', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, url: newUrl })
    });
    alert('Link actualizado');
    fetchSocials();
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <aside className="hidden md:flex w-64 bg-white shadow-md flex-col"> 
        <div className="p-6 border-b"><h1 className="text-2xl font-bold text-pink-600">Admin Panel 🧁</h1></div>
        <nav className="flex-1 p-4 space-y-2">
          <button onClick={() => setActiveTab('products')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-pink-100 text-pink-700' : 'text-gray-600 hover:bg-gray-50'}`}><Package size={20} /> Productos</button>
          <button onClick={() => setActiveTab('categories')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'categories' ? 'bg-pink-100 text-pink-700' : 'text-gray-600 hover:bg-gray-50'}`}><Layers size={20} /> Categorías</button>
          {/* NUEVO BOTÓN REDES */}
          <button onClick={() => setActiveTab('socials')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'socials' ? 'bg-pink-100 text-pink-700' : 'text-gray-600 hover:bg-gray-50'}`}><Share2 size={20} /> Redes Sociales</button>
          <button onClick={() => {setActiveTab('reports'); fetchStats();}} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'reports' ? 'bg-pink-100 text-pink-700' : 'text-gray-600 hover:bg-gray-50'}`}><BarChart3 size={20} /> Reportería</button>
        </nav>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        
        {/* VISTA PRODUCTOS */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold text-gray-800">Productos</h2><button onClick={openCreateModal} className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm"><Plus size={18} /> Nuevo</button></div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full text-left min-w-150">
                <thead className="bg-gray-50 text-gray-600 font-medium border-b"><tr><th className="p-4">Imagen</th><th className="p-4">Info</th><th className="p-4">Precio</th><th className="p-4 text-right">Acciones</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((prod) => (
                    <tr key={prod.id} className={`hover:bg-gray-50 ${!prod.is_active ? 'opacity-60 bg-gray-50' : ''}`}>
                      <td className="p-4"><div className="relative w-12 h-12"><Image src={prod.image_url} alt={prod.title} fill sizes="48px" className="rounded object-cover border" /></div></td>
                      <td className="p-4"><div className="font-bold text-gray-800">{prod.title}</div><div className="text-xs text-gray-500">{prod.category}</div></td>
                      <td className="p-4 text-gray-600">S/ {prod.price}</td>
                      <td className="p-4 flex justify-end gap-2">
                        <button onClick={() => openEditModal(prod)} className="p-2 text-blue-500 hover:bg-blue-50 rounded"><Pencil size={18} /></button>
                        <button onClick={() => toggleProductVisibility(prod.id, prod.is_active)} className="p-2 text-gray-500 hover:bg-gray-100 rounded">{prod.is_active ? <Eye size={18} /> : <EyeOff size={18} />}</button>
                        <button onClick={() => deleteProduct(prod.id)} className="p-2 text-red-400 hover:bg-red-50 rounded"><Trash2 size={18} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VISTA CATEGORIAS */}
        {activeTab === 'categories' && (
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Categorías</h2>
            <form onSubmit={handleCategorySubmit} className="flex gap-4 mb-8">
              <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Nueva categoría" className="flex-1 p-3 border rounded-lg" required />
              <button type="submit" className="bg-gray-800 text-white px-6 rounded-lg font-medium">Agregar</button>
            </form>
            <div className="bg-white rounded-xl shadow-sm border">
              <ul className="divide-y">
                {categories.map((cat) => (
                  <li key={cat.id} className="p-4 flex justify-between items-center hover:bg-gray-50"><span className="font-medium text-gray-700">{cat.name}</span><button onClick={() => deleteCategory(cat.id)} className="text-red-400 hover:text-red-600"><Trash2 size={18} /></button></li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* --- NUEVA VISTA: REDES SOCIALES --- */}
        {activeTab === 'socials' && (
          <div className="max-w-4xl animate-in fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Gestionar Redes Sociales</h2>
            
            {/* Formulario Agregar */}
            <div className="bg-white p-6 rounded-xl shadow-sm mb-8 border">
              <h3 className="font-bold text-gray-700 mb-4">Agregar Nueva Red</h3>
              <form onSubmit={handleSocialSubmit} className="flex flex-col md:flex-row gap-4">
                <select 
                  value={newSocialName} 
                  onChange={(e) => setNewSocialName(e.target.value)}
                  className="p-3 border rounded-lg bg-white"
                >
                  <option value="TikTok">TikTok</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                  <option value="YouTube">YouTube</option>
                </select>
                <input 
                  value={newSocialUrl}
                  onChange={(e) => setNewSocialUrl(e.target.value)}
                  placeholder="Pega el enlace completo (https://...)"
                  className="flex-1 p-3 border rounded-lg"
                  required
                />
                <button type="submit" className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2">
                  <Plus size={18} /> Agregar
                </button>
              </form>
            </div>

            {/* Lista de Redes */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600 font-medium border-b">
                  <tr><th className="p-4">Red</th><th className="p-4">Enlace (Editar)</th><th className="p-4 text-right">Acciones</th></tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {socials.map((social) => (
                    <tr key={social.id} className="hover:bg-gray-50">
                      <td className="p-4 font-bold text-gray-700">{social.name}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <input 
                            defaultValue={social.url}
                            className="w-full text-sm text-gray-600 border rounded px-2 py-1 focus:border-pink-500 outline-none"
                            id={`url-${social.id}`}
                          />
                          <button 
                            onClick={() => {
                              const input = document.getElementById(`url-${social.id}`);
                              updateSocialUrl(social.id, input.value);
                            }}
                            className="text-green-600 hover:text-green-800 p-1"
                            title="Guardar cambio de link"
                          >
                            <Save size={18} />
                          </button>
                        </div>
                      </td>
                      <td className="p-4 flex justify-end gap-2">
                        <button 
                          onClick={() => toggleSocialVisibility(social.id, social.is_active)} 
                          className={`p-2 rounded transition-colors ${social.is_active ? 'text-gray-500 hover:bg-gray-200' : 'text-red-400 bg-red-50'}`}
                          title={social.is_active ? "Ocultar del pie de página" : "Mostrar en pie de página"}
                        >
                          {social.is_active ? <Eye size={18} /> : <EyeOff size={18} />}
                        </button>
                        <button onClick={() => deleteSocial(social.id)} className="p-2 text-red-400 hover:bg-red-50 rounded" title="Eliminar">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {socials.length === 0 && (
                    <tr><td colSpan="3" className="p-8 text-center text-gray-500">No hay redes sociales configuradas.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VISTA REPORTES */}
        {activeTab === 'reports' && (
          <div className="space-y-8 animate-in fade-in">
            <div className="flex justify-between items-center"><h2 className="text-2xl font-bold text-gray-800">Reporte Mensual</h2><button onClick={copyReportToClipboard} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm font-medium"><Copy size={18} /> Copiar Reporte</button></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border"><h3 className="text-lg font-bold text-gray-700 mb-4">Pedidos por Categoría</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={stats.categories}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="category" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#ec4899" radius={[4, 4, 0, 0]} name="Pedidos" /></BarChart></ResponsiveContainer></div></div>
              <div className="bg-white p-6 rounded-xl shadow-sm border"><h3 className="text-lg font-bold text-gray-700 mb-4">Top Productos</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart layout="vertical" data={stats.products}><CartesianGrid strokeDasharray="3 3" /><XAxis type="number" allowDecimals={false} /><YAxis dataKey="product_name" type="category" width={100} style={{fontSize: '12px'}} /><Tooltip /><Bar dataKey="count" fill="#8b5cf6" radius={[0, 4, 4, 0]} name="Pedidos" /></BarChart></ResponsiveContainer></div></div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL PRODUCTOS */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold text-gray-800">{editingProduct ? 'Editar' : 'Nuevo'}</h3><button onClick={closeModal} className="text-gray-400 hover:text-gray-600">✕</button></div>
            <form onSubmit={handleProductSubmit} className="space-y-4">
              <div><label className="text-xs font-bold text-gray-500 uppercase">Nombre</label><input name="title" defaultValue={editingProduct?.title} required className="w-full p-2 border rounded-lg" /></div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">Descripción</label><textarea name="description" defaultValue={editingProduct?.description} required rows="3" className="w-full p-2 border rounded-lg" /></div>
              <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-gray-500 uppercase">Precio</label><input name="price" type="number" step="0.1" defaultValue={editingProduct?.price} required className="w-full p-2 border rounded-lg" /></div><div><label className="text-xs font-bold text-gray-500 uppercase">Categoría</label><select name="category" defaultValue={editingProduct?.category} className="w-full p-2 border rounded-lg">{categories.map(cat => (<option key={cat.id} value={cat.name}>{cat.name}</option>))}</select></div></div>
              <div><label className="text-xs font-bold text-gray-500 uppercase">{editingProduct ? 'Cambiar Foto' : 'Foto'}</label><input name="image" type="file" accept="image/*" required={!editingProduct} className="w-full text-sm mt-1" /></div>
              <button type="submit" disabled={loading} className="w-full py-3 bg-pink-500 text-white rounded-lg font-bold hover:bg-pink-600 transition-colors">{loading ? 'Guardando...' : 'Guardar'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}