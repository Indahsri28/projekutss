import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const AdminAvailability = () => {
  const [schedules, setSchedules] = useState([]);
  const [form, setForm] = useState({ date: '', time: '' });
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const token = localStorage.getItem("token");

  const fetchSchedules = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/availabilities");
      setSchedules(res.data);
    } catch (err) {
      console.error("Gagal ambil jadwal", err);
    }
  };

  useEffect(() => { fetchSchedules(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:8000/api/availabilities", form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      Swal.fire({
        title: "SUCCESS",
        text: "Slot waktu berhasil dibuka untuk publik.",
        icon: "success",
        confirmButtonColor: "#000"
      });
      setForm({ ...form, time: '' });
      fetchSchedules();
    } catch (err) {
      Swal.fire("ERROR", err.response?.data?.message || "Gagal simpan jadwal", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Hapus Slot?',
      text: "Slot waktu ini akan hilang dari pilihan user.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#000',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Ya, Hapus'
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/availabilities/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchSchedules();
      } catch (err) {
        Swal.fire("Error", "Gagal menghapus slot", "error");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-serif">
      {/* SIDEBAR */}
      <div className="w-64 bg-black text-white p-8 space-y-8 font-sans">
        <h1 className="font-serif text-xl tracking-widest text-[#D4AF37]">Purnamadewi Admin</h1>
        
        {/* NAVIGASI SUDAH DIPERBARUI */}
        <nav className="space-y-4 font-sans text-gray-500">
          <Link to="/admin/dashboard" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/dashboard' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Bookings</Link>
          <Link to="/admin/catalog" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/catalog' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Catalog</Link>
          <Link to="/admin/articles" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/articles' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Articles</Link>
          <Link to="/admin/availability" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/availability' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Availability</Link>
          <Link to="/admin/courses" className={`block pl-4 text-xs font-bold uppercase tracking-widest transition-all ${location.pathname === '/admin/courses' ? 'text-[#D4AF37] border-l-2 border-[#D4AF37]' : 'hover:text-white'}`}>Manage Courses</Link>
        </nav>
      </div>

      <div className="flex-1 p-10 max-w-5xl">
        <h2 className="text-3xl mb-10 tracking-widest uppercase">Manage Availability</h2>

        {/* Form Tambah Slot */}
        <form onSubmit={handleSubmit} className="bg-white p-8 border border-gray-100 shadow-sm mb-12 grid grid-cols-3 gap-6 items-end font-sans">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Select Date</label>
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B]" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Time Slot (HH:MM)</label>
            <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} className="p-3 border-b outline-none focus:border-[#B8860B]" required />
          </div>
          <button type="submit" disabled={loading} className="bg-black text-[#D4AF37] py-4 font-bold uppercase tracking-widest text-[10px] hover:bg-[#B8860B] hover:text-white transition-all">
            {loading ? "SAVING..." : "ADD TIME SLOT"}
          </button>
        </form>

        <div className="space-y-8 font-sans">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 border-b pb-2">Active Slots</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {schedules.map(s => (
              <div key={s.id} className="bg-white p-5 border border-gray-100 flex justify-between items-center group hover:border-[#B8860B] transition-all">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">{new Date(s.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' })}</p>
                  <p className="text-xl font-serif mt-1">{s.time.substring(0, 5)} <span className="text-[10px] font-sans text-gray-400">WITA</span></p>
                </div>
                <button onClick={() => handleDelete(s.id)} className="bg-red-50 text-red-400 p-2 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-400 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
            {schedules.length === 0 && <p className="col-span-3 text-center italic text-gray-400 py-10 font-serif">No slots available. Start by adding one above.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAvailability;