import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const AdminCatalog = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', category: 'Makeup', description: '' });
  const [imageFile, setImageFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]); 
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const location = useLocation();
  const token = localStorage.getItem("token");

  const fetchCatalog = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/catalogs", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setServices(res.data);
    } catch (err) {
      console.error("Gagal ambil katalog", err);
    }
  };

  useEffect(() => { fetchCatalog(); }, []);

  const handleEdit = (item) => {
    setIsEdit(true);
    setSelectedId(item.id);
    setForm({ 
      name: item.name, 
      price: item.price, 
      category: item.category, 
      description: item.description || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setForm({ name: '', price: '', category: 'Makeup', description: '' });
    setImageFile(null);
    setGalleryFiles([]);
    setIsEdit(false);
    setSelectedId(null);
    document.querySelectorAll('input[type="file"]').forEach(el => el.value = "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    if (isEdit) data.append('_method', 'PUT');

    data.append('name', form.name);
    data.append('price', form.price);
    data.append('category', form.category);
    data.append('description', form.description || '');
    if (imageFile) data.append('image', imageFile);
    
    if (galleryFiles.length > 0) {
      for (let i = 0; i < galleryFiles.length; i++) {
        data.append('gallery[]', galleryFiles[i]);
      }
    }

    try {
      const url = isEdit 
        ? `http://localhost:8000/api/catalogs/${selectedId}` 
        : "http://localhost:8000/api/catalogs";

      await axios.post(url, data, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      Swal.fire("Success!", isEdit ? "Catalog updated." : "New service added.", "success");
      resetForm();
      fetchCatalog();
    } catch (err) {
      console.error("Error Detail:", err.response?.data);
      Swal.fire("Error", "Check server or file size.", "error");
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: 'Hapus Jasa?',
      text: "Data akan dihapus permanen",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#000',
      confirmButtonText: 'Ya, Hapus'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:8000/api/catalogs/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          fetchCatalog();
          Swal.fire('Deleted!', 'Item removed.', 'success');
        } catch (err) {
          Swal.fire("Error", "Gagal menghapus", "error");
        }
      }
    });
  };

  const getGalleryCount = (galleryData) => {
    if (!galleryData) return 0;
    if (Array.isArray(galleryData)) return galleryData.length;
    try {
      const parsed = JSON.parse(galleryData);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch (e) {
      return 0;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR */}
      <div className="w-64 bg-black text-white p-8 space-y-8 min-h-screen">
        <h1 className="font-serif text-xl tracking-widest text-[#D4AF37]">Admin Panel</h1>
        
        {/* NAVIGASI SUDAH DIPERBARUI */}
        <nav className="space-y-4 font-sans text-gray-500">
          <Link to="/admin/dashboard" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/dashboard' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Bookings</Link>
          <Link to="/admin/catalog" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/catalog' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Catalog</Link>
          <Link to="/admin/articles" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/articles' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Articles</Link>
          <Link to="/admin/availability" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/availability' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Availability</Link>
          <Link to="/admin/courses" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/courses' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Manage Courses</Link>
        </nav>
      </div>

      <div className="flex-1 p-10">
        <h2 className="text-3xl font-serif mb-10">{isEdit ? "Edit Service" : "Manage Catalog"}</h2>
        
        <form onSubmit={handleSubmit} className="mb-20 grid grid-cols-2 gap-6 bg-white p-8 border border-gray-100 shadow-sm">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Service Name</label>
            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B] transition-all" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Price (IDR)</label>
            <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B] transition-all" required />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Main Photo {isEdit && '(Optional)'}</label>
            <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="p-2 text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:bg-black file:text-[#D4AF37] file:border-none file:font-bold file:uppercase file:text-[9px]" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Detail Gallery (Multiple)</label>
            <input type="file" multiple accept="image/*" onChange={(e) => setGalleryFiles(e.target.files)} className="p-2 text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:bg-[#B8860B] file:text-white file:border-none file:font-bold file:uppercase file:text-[9px]" />
          </div>

          <div className="flex flex-col gap-2 col-span-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</label>
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="p-3 border-b outline-none bg-transparent">
              <option>Makeup</option>
              <option value="Hairdo">Hairdo</option>                  {/* <-- TAMBAHAN BARU */}
              <option value="Hairdo + Makeup">Hairdo + Makeup</option>  {/* <-- TAMBAHAN BARU */}
              <option>Nails</option>
              <option>Eyelash</option>
              <option>Course</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 col-span-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</label>
            <textarea placeholder="Service details..." value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B] h-20 resize-none"></textarea>
          </div>
          
          <div className="col-span-2 flex gap-4">
            <button type="submit" className="flex-1 bg-black text-[#D4AF37] py-4 font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-[#B8860B] hover:text-white transition-all">
                {isEdit ? "Update Catalog" : "Add to Catalog"}
            </button>
            {isEdit && (
              <button type="button" onClick={resetForm} className="bg-gray-200 text-black px-8 py-4 font-bold uppercase text-[10px] tracking-widest">Cancel</button>
            )}
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(s => (
            <div key={s.id} className="bg-white border border-gray-100 shadow-sm group overflow-hidden">
              <div className="h-56 bg-gray-200 overflow-hidden relative">
                <img src={`http://localhost:8000/storage/${s.image}`} alt={s.name} className="w-full h-full object-cover" />
                {getGalleryCount(s.gallery) > 0 && (
                    <div className="absolute top-2 right-2 bg-black/50 text-white text-[8px] px-2 py-1 rounded-full font-bold">
                        +{getGalleryCount(s.gallery)} Photos
                    </div>
                )}
              </div>
              <div className="p-6">
                <span className="text-[9px] font-bold text-[#B8860B] uppercase tracking-widest">{s.category}</span>
                <h4 className="font-serif text-lg mt-1 uppercase truncate">{s.name}</h4>
                <p className="text-black text-sm font-bold mt-1">Rp {Number(s.price).toLocaleString()}</p>
                
                <div className="mt-6 flex justify-between gap-4">
                    <button onClick={() => handleEdit(s)} className="text-blue-500 text-[10px] font-bold uppercase tracking-widest hover:text-blue-700 transition-colors">Edit</button>
                    <button onClick={() => handleDelete(s.id)} className="text-red-400 text-[10px] font-bold uppercase tracking-widest hover:text-red-600 transition-all">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminCatalog;