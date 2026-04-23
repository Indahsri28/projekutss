import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const AdminArticles = () => {
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', author: 'Admin' });
  const [imageFile, setImageFile] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const location = useLocation();
  const token = localStorage.getItem("token");

  const fetchArticles = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/articles");
      setArticles(res.data);
    } catch (err) {
      console.error("Gagal ambil artikel", err);
    }
  };

  useEffect(() => { fetchArticles(); }, []);

  const handleEdit = (item) => {
    setIsEdit(true);
    setSelectedId(item.id);
    setForm({ title: item.title, content: item.content, author: item.author });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setForm({ title: '', content: '', author: 'Admin' });
    setImageFile(null);
    setIsEdit(false);
    setSelectedId(null);
    document.querySelector('input[type="file"]').value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    if (isEdit) data.append('_method', 'PUT');
    
    data.append('title', form.title);
    data.append('content', form.content);
    data.append('author', form.author);
    if (imageFile) data.append('image', imageFile);

    try {
      const url = isEdit 
        ? `http://localhost:8000/api/articles/${selectedId}` 
        : "http://localhost:8000/api/articles";

      await axios.post(url, data, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      Swal.fire("Success!", isEdit ? "Article updated." : "Article posted.", "success");
      resetForm();
      fetchArticles();
    } catch (err) {
      Swal.fire("Error", "Gagal menyimpan artikel.", "error");
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: 'Hapus Artikel?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#000',
      confirmButtonText: 'Ya, Hapus'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:8000/api/articles/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          fetchArticles();
          Swal.fire('Deleted!', 'Artikel dihapus.', 'success');
        } catch (err) {
          Swal.fire("Error", "Gagal menghapus", "error");
        }
      }
    });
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
        <h2 className="text-3xl font-serif mb-10">{isEdit ? "Edit Article" : "Write Article"}</h2>
        
        <form onSubmit={handleSubmit} className="mb-20 bg-white p-8 border border-gray-100 shadow-sm flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Title</label>
              <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B]" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Thumbnail</label>
              <input type="file" onChange={(e) => setImageFile(e.target.files[0])} className="p-2 text-xs" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Content</label>
            <textarea rows="10" value={form.content} onChange={e => setForm({...form, content: e.target.value})} className="p-3 border border-gray-100 outline-none focus:border-[#B8860B] resize-none" required></textarea>
          </div>
          
          <div className="flex gap-4">
            <button type="submit" className="flex-1 bg-black text-[#D4AF37] py-4 font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-[#B8860B] hover:text-white transition-all">
                {isEdit ? "Update Article" : "Publish Article"}
            </button>
            {isEdit && <button type="button" onClick={resetForm} className="bg-gray-100 px-10 text-xs font-bold uppercase">Cancel</button>}
          </div>
        </form>

        <div className="space-y-4">
          {articles.map(art => (
            <div key={art.id} className="bg-white p-6 border border-gray-100 flex justify-between items-center group hover:border-[#D4AF37] transition-all">
              <div className="flex items-center gap-6">
                <img src={`http://localhost:8000/storage/${art.image}`} className="w-20 h-20 object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
                <div>
                  <h4 className="font-serif text-lg uppercase">{art.title}</h4>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">By {art.author} • {new Date(art.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button onClick={() => handleEdit(art)} className="text-blue-500 text-[10px] font-bold uppercase tracking-widest">Edit</button>
                <button onClick={() => handleDelete(art.id)} className="text-red-400 text-[10px] font-bold uppercase tracking-widest">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminArticles;