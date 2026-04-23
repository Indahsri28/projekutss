import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const KatalogPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // STATE UNTUK FILTER
  const [activeFilter, setActiveFilter] = useState('Semua');
  
  // Label yang tampil di tombol (Bahasa Indonesia)
  const categories = ['Semua', 'Makeup', 'Hairdo', 'Hairdo + Makeup', 'Nails', 'Eyelash', 'Kursus'];

  // Ambil data dari database Laravel
  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/catalogs");
        setServices(res.data);
      } catch (err) {
        console.error("Gagal memuat katalog", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, []);

  // FUNGSI UNTUK MENYARING DATA
  // Logika: Jika 'Kursus' dipilih, maka cari data dengan kategori 'Course' di database
  const filteredServices = activeFilter === 'Semua' 
    ? services 
    : services.filter(item => {
        if (activeFilter === 'Kursus') {
          return item.category === 'Course' || item.category === 'Kursus';
        }
        return item.category === activeFilter;
      });

  if (loading) return (
    <div className="bg-[#FAF9F6] min-h-screen flex items-center justify-center font-serif italic text-gray-400">
      Memuat Katalog...
    </div>
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Katalog */}
        <div className="text-center mb-16 space-y-3 animate-soft">
          <h1 className="text-4xl md:text-5xl font-serif text-black tracking-tighter" style={{ fontFamily: "'Playfair Display', serif" }}>
            Purnamadewi Makeup <span className="italic font-normal text-[#B8860B] lowercase mx-2">x</span> Moonlash Beauty
          </h1>
          
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-4 bg-[#B8860B]/30"></div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500">
              Makeup • Hairdo • Nails • Eyelash • Kursus
            </p>
            <div className="h-[1px] w-4 bg-[#B8860B]/30"></div>
          </div>
          
          <div className="w-16 h-[1.5px] bg-[#B8860B] mx-auto mt-6"></div>
        </div>

        {/* TOMBOL FILTER KATEGORI */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border ${
                activeFilter === cat 
                  ? 'border-black bg-black text-[#D4AF37]' 
                  : 'border-gray-200 bg-transparent text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Galeri Katalog - Grid 3 Kolom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredServices.map((item) => (
            <div key={item.id} className="group flex flex-col">
              <Link to={`/katalog/${item.id}`} className="relative h-[450px] overflow-hidden bg-gray-200 block">
                <img 
                  src={`http://localhost:8000/storage/${item.image}`} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                   <span className="bg-white text-black px-8 py-3 text-[10px] font-bold uppercase tracking-widest translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                     Lihat Galeri
                   </span>
                </div>
              </Link>

              <div className="mt-8 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[#B8860B] text-[9px] font-bold uppercase tracking-[0.3em]">{item.category}</span>
                  <div className="h-[0.5px] flex-grow mx-4 bg-[#B8860B]/20"></div>
                </div>

                <h3 className="text-2xl font-serif text-black tracking-tight uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.name}
                </h3>

                <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-2 italic">
                  "{item.description}"
                </p>

                <div className="pt-4 flex justify-between items-end border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-[#B8860B] text-[10px] italic font-serif">mulai dari</span>
                    <span className="text-xl font-serif text-black">
                      Rp {Number(item.price).toLocaleString('id-ID')}
                    </span>
                  </div>
                  
                  <Link to={`/katalog/${item.id}`} className="text-black text-[9px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-[#B8860B] hover:border-[#B8860B] transition-all">
                    Lihat Detail —
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pesan jika data kosong */}
        {filteredServices.length === 0 && (
          <div className="text-center py-20 border border-dashed border-gray-200">
             <p className="text-gray-400 italic font-serif">
               Layanan untuk kategori "{activeFilter}" belum tersedia saat ini.
             </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default KatalogPage;