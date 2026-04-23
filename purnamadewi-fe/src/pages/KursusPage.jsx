import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const KursusPage = () => {
  const [courseProcessPhotos, setCourseProcessPhotos] = useState([]); 
  const [coursePackages, setCoursePackages] = useState([]);       
  const [studentMasterpieces, setStudentMasterpieces] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resProcess = await axios.get("http://localhost:8000/api/course-process-photos").catch(() => ({ data: [] }));
        const resCatalog = await axios.get("http://localhost:8000/api/catalogs").catch(() => ({ data: [] }));
        const resStudents = await axios.get("http://localhost:8000/api/student-work-photos").catch(() => ({ data: [] }));

        // Logika filter 'course' tetap dipertahankan agar data muncul dari DB
        const filteredCourses = resCatalog.data.filter(item => 
          item.category && item.category.toLowerCase() === 'course'
        );

        setCourseProcessPhotos(resProcess.data);
        setCoursePackages(filteredCourses);
        setStudentMasterpieces(resStudents.data);

      } catch (err) {
        console.error("Gagal ambil data kursus", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* === 1. HEADER === */}
        <div className="text-center mb-20">
          <span className="text-[#B8860B] text-[10px] font-black uppercase tracking-[0.6em] block">Akademi</span>
          <h1 className="text-5xl font-serif text-black uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
            Edukasi <span className="italic font-normal lowercase text-[#B8860B]">& Keahlian</span>
          </h1>
          <div className="w-16 h-[1px] bg-[#B8860B] mx-auto mt-6"></div>
        </div>

        {/* === 2. PROSES BELAJAR (GALERI MENTORING) === */}
        <div className="mb-32">
          <div className="flex justify-between items-end mb-10 border-b border-gray-200 pb-6">
            <h2 className="text-3xl font-serif">Proses Belajar</h2>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">Sesi bimbingan langkah demi langkah</p>
          </div>
          
          {loading ? (
              <p className="text-center italic font-serif text-gray-400 py-10">Memuat foto...</p>
          ) : courseProcessPhotos.length === 0 ? (
              <p className="text-center italic font-serif text-gray-400 py-10 border border-dashed">Belum ada foto proses mentoring yang diunggah.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {courseProcessPhotos.map((photo, index) => (
                <div key={photo.id} className="group relative h-[300px] overflow-hidden bg-gray-100 shadow-sm">
                  <img 
                    src={`http://localhost:8000/storage/${photo.image}`} 
                    alt={`Proses Belajar ${index + 1}`} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-zoom-in"
                  />
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all">
                    <span className="text-white text-[9px] uppercase tracking-widest bg-black/50 px-2 py-1">Mentoring 0{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* === 3. PAKET KURSUS === */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-32">
          {loading ? (
             <p className="col-span-3 text-center italic font-serif text-gray-400">Memuat paket kursus...</p>
          ) : coursePackages.length === 0 ? (
             <p className="col-span-3 text-center italic font-serif text-gray-400">Belum ada paket kursus yang dipublikasikan.</p>
          ) : (
            coursePackages.map((pkg) => (
              <div key={pkg.id} className="bg-white border border-gray-100 p-8 shadow-sm flex flex-col justify-between min-h-[250px] group hover:border-[#B8860B] transition-all duration-500">
                <div>
                  <h3 className="text-2xl font-serif mb-4 uppercase leading-tight">{pkg.name}</h3>
                  <ul className="space-y-2 mb-8 text-[11px] text-gray-500">
                    {pkg.description ? pkg.description.split('\n').map((f, index) => (
                      f.trim() && <li key={index}>• {f}</li>
                    )) : <li>• Kursus Kustom</li>}
                  </ul>
                </div>
                
                <div className="flex justify-between items-end">
                  <span className="text-xl font-serif text-black">
                     {pkg.price >= 1000000 
                        ? `Rp ${(pkg.price / 1000000).toFixed(1).replace('.0', '')} Juta` 
                        : `Rp ${pkg.price.toLocaleString('id-ID')}`}
                  </span>
                  <Link to="/booking" className="text-[9px] font-bold uppercase border-b border-black pb-1 group-hover:text-[#B8860B] group-hover:border-[#B8860B] transition-colors">
                    Daftar Sekarang
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* === 4. HASIL KARYA MURID === */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif italic mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Karya Terbaik Murid</h2>
            <p className="text-gray-400 text-xs uppercase tracking-widest">Menampilkan hasil nyata dari para lulusan kami</p>
          </div>
          
          {loading ? (
              <p className="text-center italic font-serif text-gray-400 py-10">Memuat karya...</p>
          ) : studentMasterpieces.length === 0 ? (
              <p className="text-center italic font-serif text-gray-400 py-10 border border-dashed col-span-3">Belum ada hasil karya murid yang diposting.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {studentMasterpieces.map((work, index) => (
                 <div key={work.id} className="flex flex-col space-y-4 group">
                    <div className="h-[450px] overflow-hidden bg-gray-100 shadow-xl relative">
                      <img 
                        src={`http://localhost:8000/storage/${work.image}`} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                        alt={`Karya murid ${index + 1}`} 
                      />
                    </div>
                    <div className="px-2">
                       <p className="text-black text-sm font-serif">{work.title}</p>
                       <p className="text-[#B8860B] text-[9px] uppercase font-bold tracking-widest">{work.caption || 'Karya Lulusan'}</p>
                    </div>
                 </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default KursusPage;