import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from 'sweetalert2';

const KatalogDetailPage = () => {
  const { id } = useParams(); // Ambil ID dari URL (Misal: 10)
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        // Ambil data dari API
        const res = await axios.get(`http://localhost:8000/api/catalogs`);
        
        // Debugging: Cek di console log browser
        console.log("Daftar dari API:", res.data);
        console.log("ID yang dicari dari URL:", id);

        // Cari data yang ID-nya cocok
        // Paksa keduanya jadi String agar "10" cocok dengan 10
        const foundData = res.data.find(item => String(item.id) === String(id));
        
        if (foundData) {
          console.log("Ketemu! Data:", foundData);
          setService(foundData);
        } else {
          console.log("Yah, ID ini tidak ada di daftar API.");
          setService(null);
        }
      } catch (err) {
        console.error("Gagal ambil data detail", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchDetail();
    }
  }, [id]);

  const handleBookingClick = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      Swal.fire({
        title: 'ACCESS DENIED',
        text: 'Silakan login terlebih dahulu untuk melakukan reservasi.',
        icon: 'info',
        confirmButtonText: 'GO TO LOGIN',
        confirmButtonColor: '#000000',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
    } else {
      navigate("/booking");
    }
  };

  if (loading) return (
    <div className="bg-[#FAF9F6] min-h-screen flex items-center justify-center italic text-gray-400 font-serif">
      Loading Collection...
    </div>
  );

  if (!service) return (
    <div className="bg-[#FAF9F6] min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center">
      <h2 className="text-2xl font-serif text-gray-800">Katalog tidak ditemukan.</h2>
      <p className="text-gray-500 text-sm italic">ID {id} mungkin sudah dihapus atau URL tidak valid.</p>
      <Link to="/katalog" className="mt-4 text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-[#B8860B] hover:border-[#B8860B] transition-all">
        Kembali ke Katalog
      </Link>
    </div>
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <Link to="/katalog" className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-[#B8860B] transition-colors">← Back to Catalog</Link>
          <h1 className="text-4xl md:text-5xl font-serif text-black uppercase mt-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            {service.name} <span className="italic text-[#B8860B] lowercase font-normal">collection</span>
          </h1>
          <div className="w-20 h-[1px] bg-[#B8860B] my-6"></div>
          <p className="text-gray-500 italic text-sm max-w-2xl leading-relaxed">"{service.description}"</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* FOTO UTAMA */}
          <div className="h-[450px] bg-gray-200 overflow-hidden shadow-sm group relative">
             <div className="absolute top-4 left-4 z-10 bg-black/50 text-white text-[8px] px-2 py-1 uppercase font-bold tracking-widest">Main Look</div>
            <img 
              src={`http://localhost:8000/storage/${service.image}`} 
              alt="Main Look" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
          </div>

          {/* FOTO-FOTO GALLERY (DETAIL) */}
          {service.gallery && (Array.isArray(service.gallery) ? service.gallery : JSON.parse(service.gallery)).map((img, index) => (
            <div key={index} className="h-[450px] bg-gray-200 overflow-hidden shadow-sm group">
              <img 
                src={`http://localhost:8000/storage/${img}`} 
                alt={`Detail Look ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
            </div>
          ))}
        </div>

        {/* Footer Action */}
        <div className="mt-24 text-center border-t border-gray-100 pt-16">
          <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] mb-8">Ready for your transformation?</p>
          <button 
            onClick={handleBookingClick}
            className="bg-black text-[#D4AF37] px-16 py-6 text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-[#B8860B] hover:text-white transition-all shadow-xl"
          >
            Booking Sekarang —
          </button>
        </div>
      </div>
    </div>
  );
};

export default KatalogDetailPage;