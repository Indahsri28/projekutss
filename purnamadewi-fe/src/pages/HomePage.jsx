import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import fotoMuse from "../assets/muse-2.jpeg"; 

const HomePage = () => {
  const [previewCatalogs, setPreviewCatalogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCatalogs = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/catalogs");
        setPreviewCatalogs(res.data.slice(0, 3));
      } catch (error) {
        console.error("Gagal memuat cuplikan katalog", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCatalogs();
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#FAF9F6] min-h-screen overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&display=swap');
          @keyframes softFadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-soft { 
            animation: softFadeIn 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; 
            opacity: 0;
          }
        `}
      </style>

      {/* --- SEKSI 1: HERO (UKURAN IDEAL + GAP NAVBAR) --- */}
      {/* mt-4 memberikan gap kecil dengan navbar, h-[calc(100vh-120px)] membuatnya lebih ringkas */}
      <section className="relative flex flex-col md:flex-row h-auto md:h-[calc(100vh-120px)] w-full max-w-7xl mx-auto mt-4 mb-4 bg-[#FAF9F6] overflow-hidden items-center shadow-[0_10px_30px_-15px_rgba(0,0,0,0.03)] rounded-sm">
        
        {/* SISI KIRI: AREA TEKS */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-20 z-10 py-10 md:py-0 order-2 md:order-1">
          <div className="max-w-md space-y-6 text-center md:text-left mx-auto md:mx-0"> 
            <div className="animate-soft" style={{ animationDelay: '0.2s' }}>
              <span className="text-[#B8860B] text-[10px] font-black uppercase tracking-[0.5em] mb-3 block">
                Kolaborasi Kecantikan Terbaik
              </span>
              <h1 className="text-3xl md:text-5xl font-serif text-black leading-[1.15] tracking-tight" 
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                Purnamadewi Makeup <br />
                <span className="text-[#B8860B] italic font-normal tracking-tight block -mt-1">
                  x Moonlash Beauty
                </span>
              </h1>
            </div>

            <div className="animate-soft space-y-4 flex flex-col items-center md:items-start" style={{ animationDelay: '0.6s' }}>
              <div className="w-12 h-[2px] bg-[#B8860B]"></div>
              <p className="text-gray-800 text-[13px] leading-relaxed font-medium">
                Berawal dari dedikasi dalam seni rias wajah profesional, <span className="text-[#B8860B] font-bold text-xs">Purnamadewi Makeup</span> bersinergi dengan <span className="text-[#B8860B] font-bold text-xs">Moonlash Beauty</span> untuk menghadirkan layanan kecantikan komprehensif. 
              </p>
            </div>
            
            <div className="animate-soft pt-2" style={{ animationDelay: '1s' }}>
              <Link to="/katalog" className="group relative inline-block">
                <span className="relative z-10 bg-black text-[#D4AF37] px-12 py-4 text-[10px] font-bold uppercase tracking-widest block transition-all group-hover:bg-[#D4AF37] group-hover:text-white shadow-xl">
                  Jelajahi Karya Kami
                </span>
                <div className="absolute inset-0 border border-[#B8860B] translate-x-1 translate-y-1 opacity-30"></div>
              </Link>
            </div>
          </div>
        </div>

        {/* SISI KANAN: FOTO MUSE */}
        <div className="w-full md:flex-1 relative h-[380px] md:h-full animate-soft order-1 md:order-2" style={{ animationDelay: '0.4s' }}>
          <div className="h-full w-full overflow-hidden relative">
            <img src={fotoMuse} alt="Inspirasi Purnamadewi" className="w-full h-full object-cover" />
            <div className="absolute inset-y-0 left-0 w-full md:w-48 bg-gradient-to-b md:bg-gradient-to-r from-[#FAF9F6] via-[#FAF9F6]/10 to-transparent"></div>
          </div>
          <div className="absolute inset-6 md:inset-10 border border-[#B8860B]/10 pointer-events-none"></div>
        </div>
      </section>

      {/* --- SEKSI 2: FILOSOFI --- */}
      <section className="py-20 md:py-28 bg-white px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex justify-center items-center gap-4">
            <div className="h-[1px] w-12 bg-[#B8860B]"></div>
            <span className="text-[#B8860B] text-[10px] font-bold uppercase tracking-[0.4em]">Esensi Kami</span>
            <div className="h-[1px] w-12 bg-[#B8860B]"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-black italic leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            "Kecantikan dan Kepercayaan Diri dalam Setiap Sentuhan"
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-loose font-light">
            Kami percaya bahwa riasan bukan sekadar menutupi, melainkan menonjolkan karakter unik setiap individu. 
            Berbasis di Singaraja, kami berdedikasi memberikan pengalaman kecantikan mewah untuk hari spesial Anda.
          </p>
          <p className="text-[#B8860B] text-[10px] font-bold uppercase tracking-[0.8em] pt-4">Singaraja • Bali</p>
        </div>
      </section>

      {/* --- SEKSI 3: CUPLIKAN LAYANAN --- */}
      <section className="py-24 bg-[#FAF9F6] px-6">
        {/* ... (Konten Seksi 3 tetap sama seperti sebelumnya) */}
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16 gap-6 border-b border-gray-200 pb-10">
            <div className="max-w-xl">
              <span className="text-[#B8860B] text-[9px] font-bold uppercase tracking-[0.5em] mb-3 block">Portofolio Kami</span>
              <h2 className="text-3xl md:text-4xl font-serif text-black uppercase tracking-tighter leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Pesona Eksklusif <br /> 
                <span className="italic font-normal lowercase text-[#B8860B]">cuplikan koleksi</span>
              </h2>
            </div>
            <Link to="/katalog" className="text-black text-[9px] font-bold uppercase tracking-[0.3em] border-b border-black/20 pb-1 hover:text-[#B8860B] hover:border-[#B8860B] transition-all">
              Lihat Semua Katalog —
            </Link>
          </div>

          {loading ? (
            <p className="text-center italic font-serif text-gray-400 py-20">Memuat koleksi terbaik kami...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {previewCatalogs.map((item) => (
                <div key={item.id} className="group cursor-pointer flex flex-col">
                  <Link to={`/katalog/${item.id}`} className="relative h-[380px] w-full overflow-hidden mb-6 bg-gray-100 shadow-sm block">
                    <img 
                      src={`http://localhost:8000/storage/${item.image}`} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                       <span className="bg-white text-black px-6 py-2 text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                         Lihat Detail
                       </span>
                    </div>
                  </Link>

                  <div className="flex flex-col space-y-2 px-1 text-center md:text-left">
                    <h3 className="font-serif text-2xl text-black uppercase tracking-tight group-hover:text-[#B8860B] transition-colors leading-none">
                      {item.name}
                    </h3>
                    <div className="w-10 h-[1.5px] bg-[#B8860B] mx-auto md:mx-0"></div>
                    <p className="text-gray-500 text-[11px] uppercase tracking-wider leading-relaxed line-clamp-2">
                      {item.description || "Layanan eksklusif dari Purnamadewi Makeup."}
                    </p>
                    <div className="pt-2">
                      <Link to={`/katalog/${item.id}`} className="flex items-center justify-center md:justify-start gap-2 group/price">
                        <span className="text-[#B8860B] text-[13px] italic font-serif lowercase">mulai dari</span>
                        <span className="text-black text-2xl font-serif tracking-tighter">
                          {item.price >= 1000000 
                            ? `${(item.price / 1000000).toFixed(1).replace('.0', '')}jt` 
                            : `${item.price / 1000}k`}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;