import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const AdminCourses = () => {
  const [activeTab, setActiveTab] = useState('masterpieces'); // Default tab
  const token = localStorage.getItem("token");
  const location = useLocation();

  // --- 1. State & Fungsi untuk Tab Masterpieces (Hasil Murid) ---
  const [studentWorks, setStudentWorks] = useState([]);
  const [workForm, setWorkForm] = useState({ title: '', caption: '' });
  const [workImageFile, setWorkImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- 2. State & Fungsi BARU untuk Tab Process (Mentoring) ---
  const [processPhotos, setProcessPhotos] = useState([]);
  const [processImageFile, setProcessImageFile] = useState(null);
  const [loadingProcess, setLoadingProcess] = useState(false);

  // --- Ambil Data Keduanya ---
  const fetchAllData = async () => {
    try {
      const resWorks = await axios.get("http://localhost:8000/api/student-work-photos");
      setStudentWorks(resWorks.data);

      const resProcess = await axios.get("http://localhost:8000/api/course-process-photos");
      setProcessPhotos(resProcess.data);
    } catch (err) {
      console.error("Gagal ambil data", err);
    }
  };

  useEffect(() => {
    fetchAllData(); // Ambil data saat tab dimuat
  }, []);

  // === FUNGSI TAB 1 ===
  const handleAddWork = async (e) => {
    e.preventDefault();
    if (!workImageFile) return Swal.fire("ERROR", "Wajib upload foto hasil murid.", "error");
    
    setLoading(true);
    const data = new FormData();
    data.append('title', workForm.title || `Graduation Look`);
    data.append('caption', workForm.caption || `Purnamadewi Academy Graduates`);
    data.append('image', workImageFile);

    try {
      await axios.post("http://localhost:8000/api/student-work-photos", data, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      Swal.fire("SUCCESS", "Foto hasil murid berhasil diposting.", "success");
      setWorkForm({ title: '', caption: '' });
      document.getElementById('studentWorkImage').value = '';
      setWorkImageFile(null);
      fetchAllData();
    } catch (err) {
      Swal.fire("Error", "Gagal menyimpan foto hasil murid", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteWork = async (id) => {
    const result = await Swal.fire({
      title: 'Hapus Hasil Murid?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Ya, Hapus'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/student-work-photos/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchAllData();
      } catch (err) {
        Swal.fire("Error", "Gagal hapus", "error");
      }
    }
  };

  // === FUNGSI BARU UNTUK TAB 2 ===
  const handleAddProcess = async (e) => {
    e.preventDefault();
    if (!processImageFile) return Swal.fire("ERROR", "Wajib upload foto proses belajar.", "error");
    
    setLoadingProcess(true);
    const data = new FormData();
    data.append('image', processImageFile); // Cuma butuh foto aja

    try {
      await axios.post("http://localhost:8000/api/course-process-photos", data, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      Swal.fire("SUCCESS", "Foto proses belajar berhasil diposting.", "success");
      document.getElementById('processImage').value = '';
      setProcessImageFile(null);
      fetchAllData();
    } catch (err) {
      Swal.fire("Error", "Gagal menyimpan foto proses belajar", "error");
    } finally {
      setLoadingProcess(false);
    }
  };

  const handleDeleteProcess = async (id) => {
    const result = await Swal.fire({
      title: 'Hapus Foto Mentoring?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Ya, Hapus'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/course-process-photos/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchAllData();
      } catch (err) {
        Swal.fire("Error", "Gagal hapus", "error");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR (TETAP SAMA) */}
      <div className="w-64 bg-black text-white p-8 space-y-8">
        <h1 className="font-serif text-xl tracking-widest text-[#D4AF37]">Purnamadewi Admin</h1>
        <nav className="space-y-4 font-sans text-gray-500">
          <Link to="/admin/dashboard" className={`block pl-4 text-xs font-bold uppercase tracking-widest ${location.pathname === '/admin/dashboard' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : ''}`}>Bookings</Link>
          <Link to="/admin/catalog" className={`block pl-4 text-xs font-bold uppercase tracking-widest ${location.pathname === '/admin/catalog' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : ''}`}>Catalog</Link>
          <Link to="/admin/articles" className={`block pl-4 text-xs font-bold uppercase tracking-widest ${location.pathname === '/admin/articles' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : ''}`}>Articles</Link>
          <Link to="/admin/availability" className={`block pl-4 text-xs font-bold uppercase tracking-widest ${location.pathname === '/admin/availability' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : ''}`}>Availability</Link>
          <Link to="/admin/courses" className={`block pl-4 text-xs font-bold uppercase tracking-widest ${location.pathname === '/admin/courses' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : ''}`}>Manage Courses</Link>
        </nav>
      </div>

      {/* CONTENT */}
      <div className="flex-1 p-10 font-serif">
        <h2 className="text-3xl mb-10 tracking-widest uppercase">Purnamadewi Academy Management</h2>
        
        {/* TABS */}
        <div className="flex gap-4 border-b border-gray-100 mb-12 text-[10px] font-bold uppercase tracking-widest font-sans">
          <button onClick={() => setActiveTab('masterpieces')} className={`pb-4 px-2 ${activeTab === 'masterpieces' ? 'text-black border-b-2 border-[#B8860B]' : 'text-gray-400'}`}>1. Student Work Gallery</button>
          <button onClick={() => setActiveTab('process')} className={`pb-4 px-2 ${activeTab === 'process' ? 'text-black border-b-2 border-[#B8860B]' : 'text-gray-400'}`}>2. Mentoring Gallery</button>
          <Link to="/admin/catalog" className={`pb-4 px-2 ${activeTab === 'packages' ? 'text-black border-b-2 border-[#B8860B]' : 'text-gray-400'}`}>3. Course Packages (Go to Catalog)</Link>
        </div>

        {/* === TAB 1: MANAGE STUDENT MASTERPIECES (HASIL MURID) === */}
        {activeTab === 'masterpieces' && (
          <div className="space-y-12">
            
            {/* Form Tambah */}
            <form onSubmit={handleAddWork} className="bg-white p-8 border border-gray-100 shadow-sm grid grid-cols-2 gap-x-8 gap-y-6 flex-end items-end font-sans">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Student Work Photo</label>
                <input id="studentWorkImage" type="file" onChange={(e) => setWorkImageFile(e.target.files[0])} className="p-2 border-b outline-none text-xs text-gray-400 file:bg-black file:text-[#D4AF37] file:px-3 file:py-1 file:border-none file:font-bold file:text-[9px] file:uppercase" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Title (ex: Look by Student 01)</label>
                <input type="text" value={workForm.title} onChange={e => setWorkForm({...workForm, title: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B]" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Caption (ex: MUA Intensive Class 2026)</label>
                <input type="text" value={workForm.caption} onChange={e => setWorkForm({...workForm, caption: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B]" required />
              </div>
              <button type="submit" disabled={loading} className="bg-black text-[#D4AF37] py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-[#B8860B] hover:text-white transition-all shadow-xl mt-5">
                {loading ? "SAVING..." : "ADD MASTERPIECE"}
              </button>
            </form>

            {/* List Masterpieces */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
              {studentWorks.map((work, index) => (
                <div key={work.id} className="bg-white p-5 border border-gray-100 flex flex-col group hover:border-[#B8860B] transition-all">
                  <div className="h-48 overflow-hidden bg-gray-50 mb-4 relative">
                    <img src={`http://localhost:8000/storage/${work.image}`} className="w-full h-full object-cover" alt="" />
                    <button onClick={() => handleDeleteWork(work.id)} className="absolute top-2 right-2 bg-red-400 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Masterpiece {index + 1}</p>
                    <p className="text-sm font-serif mt-1 truncate">{work.title}</p>
                    <p className="text-[#B8860B] text-[8px] uppercase font-bold tracking-widest truncate">{work.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === TAB 2: MANAGE LEARNING PROCESS (KODE BARU!) === */}
        {activeTab === 'process' && (
          <div className="space-y-12">
            
            {/* Form Tambah Foto Mentoring */}
            <form onSubmit={handleAddProcess} className="bg-white p-8 border border-gray-100 shadow-sm flex items-end gap-8 font-sans">
              <div className="flex flex-col gap-2 flex-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Mentoring Process Photo</label>
                <input id="processImage" type="file" onChange={(e) => setProcessImageFile(e.target.files[0])} className="p-2 border-b outline-none text-xs text-gray-400 file:bg-black file:text-[#D4AF37] file:px-3 file:py-1 file:border-none file:font-bold file:text-[9px] file:uppercase w-full" required />
              </div>
              <button type="submit" disabled={loadingProcess} className="bg-black text-[#D4AF37] py-4 px-10 font-bold uppercase tracking-widest text-[10px] hover:bg-[#B8860B] hover:text-white transition-all shadow-xl">
                {loadingProcess ? "SAVING..." : "ADD MENTORING PHOTO"}
              </button>
            </form>

            {/* List Foto Mentoring */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
              {processPhotos.map((photo, index) => (
                <div key={photo.id} className="bg-white border border-gray-100 relative group overflow-hidden">
                  <img src={`http://localhost:8000/storage/${photo.image}`} className="w-full h-40 object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
                  
                  {/* Tombol Delete */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex justify-center items-center">
                     <button onClick={() => handleDeleteProcess(photo.id)} className="bg-red-500 text-white text-[9px] font-bold uppercase tracking-widest px-4 py-2 hover:bg-red-600 transition-colors">Delete</button>
                  </div>
                  
                  <div className="p-3 text-center">
                     <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Session 0{index + 1}</p>
                  </div>
                </div>
              ))}
              
              {/* Pesan kalau kosong */}
              {processPhotos.length === 0 && (
                 <p className="col-span-4 text-center italic text-gray-400 py-10 font-serif">Belum ada foto mentoring yang di-upload.</p>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminCourses;