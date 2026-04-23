import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Link, useLocation } from "react-router-dom";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation(); 

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/bookings", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Hapus Data?',
      text: "Data booking ini akan dihapus permanen.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#000',
      confirmButtonText: 'Ya, Hapus'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = localStorage.getItem("token");
          await axios.delete(`http://localhost:8000/api/bookings/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          Swal.fire('Deleted!', 'Data berhasil dihapus.', 'success');
          fetchBookings(); 
        } catch (err) {
          Swal.fire('Error', 'Gagal menghapus data', 'error');
        }
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR */}
      <div className="w-64 bg-black text-white p-8 space-y-8">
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

      {/* CONTENT */}
      <div className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-serif">Customer Bookings</h2>
          <button onClick={() => window.location.reload()} className="bg-white border border-black px-4 py-2 text-[10px] font-bold uppercase tracking-widest">Refresh</button>
        </header>

        <div className="bg-white shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Customer</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Service</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Schedule</th>
                <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Actions</th>
              </tr>
            </thead>
           <tbody className="divide-y divide-gray-100">
  {bookings.map((item) => (
    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
      <td className="p-4">
        {/* GANTI customer_name jadi fullName */}
        <div className="text-sm font-bold text-black">{item.fullName}</div>
        {/* GANTI customer_phone jadi phone */}
        <div className="text-xs text-gray-400">{item.phone}</div>
      </td>
      <td className="p-4 text-sm text-gray-600">
        {/* GANTI logic ini agar menampilkan nama service langsung */}
        {item.service}
      </td>
      <td className="p-4">
        {/* GANTI booking_date jadi date */}
        <div className="text-sm text-black">{item.date}</div>
        {/* GANTI booking_time jadi time */}
        <div className="text-[10px] font-bold text-[#B8860B]">{item.time}</div>
      </td>
      <td className="p-4">
        <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 text-xs font-bold uppercase tracking-widest">Delete</button>
      </td>
    </tr>
  ))}
</tbody>
          </table>
          {bookings.length === 0 && !loading && (
            <div className="p-10 text-center text-gray-400 text-sm italic">Belum ada booking masuk.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;