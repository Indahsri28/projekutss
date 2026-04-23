import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from 'sweetalert2';

const BookingPage = () => {
  const navigate = useNavigate();
  
  // 1. State Database
  const [availabilities, setAvailabilities] = useState([]);
  const [catalogs, setCatalogs] = useState([]);

  // 2. State Form (Disinkronkan dengan Migration: fullName, phone, service, date, time)
  const [formData, setFormData] = useState({
    fullName: JSON.parse(localStorage.getItem("user"))?.name || "",
    service: "", 
    location: "",
    date: "",
    time: ""
  });
  const [phone, setPhone] = useState("62");
  const [loading, setLoading] = useState(false);

  // 3. Ambil Data
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire({
        title: 'AKSES DITOLAK',
        text: 'Silakan masuk terlebih dahulu untuk melakukan reservasi.',
        icon: 'info',
        confirmButtonColor: '#000000',
        customClass: { popup: 'rounded-none' }
      }).then(() => navigate("/login"));
      return;
    }

    axios.get("http://localhost:8000/api/availabilities")
      .then(res => setAvailabilities(res.data))
      .catch(err => console.error("Gagal ambil jadwal", err));

    axios.get("http://localhost:8000/api/catalogs")
      .then(res => setCatalogs(res.data))
      .catch(err => console.error("Gagal ambil layanan", err));

    window.scrollTo(0, 0);
  }, [navigate]);

  const availableTimesForSelectedDate = availabilities.filter(
    (slot) => slot.date === formData.date
  );

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    if (value === "" || (/^62[0-9]*$/.test(value) && value.length <= 15)) {
      setPhone(value);
    }
  };

  // 4. Fungsi Submit
  const handleBooking = async (e) => {
    e.preventDefault();
    if (!formData.date || !formData.time || !formData.service) {
      Swal.fire({ icon: 'error', title: 'Oops...', text: 'Lengkapi semua data terlebih dahulu!' });
      return;
    }

    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      // Mengirim data ke Laravel
      await axios.post("http://localhost:8000/api/bookings", {
        fullName: formData.fullName, 
        phone: phone,               
        service: formData.service,   
        location: formData.location || "Studio Purnamadewi", 
        date: formData.date,         
        time: formData.time          
      }, {
        headers: { 
            Authorization: `Bearer ${token}`,
            Accept: 'application/json' // Tambahan agar Laravel merespon dengan JSON jika ada error
        }
      });

      const message = `Halo Purnamadewi Makeup!%0A%0ASaya ingin konfirmasi pesanan:%0A%0A` +
                      `• Nama: ${formData.fullName}%0A` +
                      `• Layanan: ${formData.service}%0A` +
                      `• Tanggal: ${formData.date}%0A` +
                      `• Jam: ${formData.time}%0A` +
                      `• Lokasi: ${formData.location || "Studio Purnamadewi"}%0A%0A` +
                      `Mohon segera dikonfirmasi ya, terima kasih!`;

      const whatsappURL = `https://wa.me/6282147264713?text=${message}`;

      Swal.fire({
        title: 'RESERVASI BERHASIL',
        text: 'Data Anda telah tersimpan. Silakan konfirmasi via WhatsApp.',
        icon: 'success',
        confirmButtonColor: '#000000',
        confirmButtonText: 'KONFIRMASI KE WHATSAPP',
        customClass: { popup: 'rounded-none' }
      }).then(() => {
        window.open(whatsappURL, "_blank");
        navigate("/"); 
      });

    } catch (error) {
      // Menangkap pesan error spesifik dari Laravel agar mudah di-debug
      const serverError = error.response?.data?.message || 'Terjadi kesalahan saat menyimpan data.';
      console.error("Detail Error:", error.response?.data);

      Swal.fire({
        icon: 'error',
        title: 'Gagal',
        text: serverError
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#B8860B] text-[10px] font-bold uppercase tracking-[0.6em] block">Reservasi</span>
          <h1 className="text-5xl font-serif text-black" style={{ fontFamily: "'Playfair Display', serif" }}>
            Atur Jadwal <span className="italic font-normal lowercase text-[#B8860B]">Rias Anda</span>
          </h1>
          <div className="w-20 h-[1px] bg-[#B8860B] mx-auto mt-6"></div>
        </div>

        <form onSubmit={handleBooking} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <h2 className="text-2xl font-serif text-black border-b border-gray-200 pb-4">Data Pribadi</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Nama Lengkap</label>
                  <input type="text" required value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-[#B8860B] outline-none text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Nomor WhatsApp</label>
                  <input type="tel" required value={phone} onChange={handlePhoneChange}
                    className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-[#B8860B] outline-none text-sm font-mono" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Pilih Layanan</label>
                <select required value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-[#B8860B] outline-none text-sm"
                >
                  <option value="" disabled>-- Pilih Layanan --</option>
                  {catalogs.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Lokasi Acara</label>
                <textarea value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder="Alamat Lengkap / Studio" 
                  className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-[#B8860B] outline-none text-sm h-20 resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <h2 className="text-2xl font-serif text-black border-b border-gray-200 pb-4">Ketersediaan Jadwal</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Pilih Tanggal</label>
                <input type="date" required value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value, time: ''})}
                  className="w-full bg-white border border-gray-100 p-4 shadow-sm outline-none text-sm uppercase tracking-widest" />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Slot Waktu Tersedia</label>
                {!formData.date && <p className="text-xs italic text-gray-400">Pilih tanggal terlebih dahulu.</p>}
                
                {formData.date && availableTimesForSelectedDate.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {availableTimesForSelectedDate.map((slot) => (
                      <button key={slot.id} type="button" onClick={() => setFormData({...formData, time: slot.time})}
                        className={`p-4 text-left border transition-all ${formData.time === slot.time ? "border-[#B8860B] bg-[#B8860B] text-white" : "border-gray-200 bg-white"}`}>
                        <span className="text-sm font-bold">{slot.time.substring(0, 5)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button type="submit" disabled={loading}
                className="w-full bg-black text-[#D4AF37] py-5 text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-[#B8860B] transition-all mt-8">
                {loading ? "Memproses..." : "Konfirmasi Reservasi"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;