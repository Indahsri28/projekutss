import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const RegisterPage = () => {
  // 1. Inisialisasi State untuk Form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "", 
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 2. Fungsi untuk menangkap perubahan input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 3. Fungsi Submit ke Laravel
  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validasi sederhana: Cek password sama atau tidak
    if (formData.password !== formData.password_confirmation) {
      alert("Password dan Konfirmasi Password tidak cocok!");
      setLoading(false);
      return;
    }

    try {
      // Pastikan URL ini sesuai dengan server Laravel kamu (biasanya port 8000)
      const response = await axios.post("http://localhost:8000/api/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        password_confirmation: formData.password_confirmation,
      });

      console.log("Registrasi Berhasil:", response.data);
      alert("Akun berhasil dibuat! Silakan login.");
      navigate("/login"); 
    } catch (error) {
      console.error("Registrasi Gagal:", error.response?.data);
      
      // Mengambil pesan error spesifik dari Laravel
      const serverErrors = error.response?.data;
      
      if (serverErrors?.email) {
        alert("Email sudah terdaftar! Gunakan email lain.");
      } else if (serverErrors?.password) {
        alert("Password bermasalah (minimal 8 karakter).");
      } else {
        alert(
          serverErrors?.message || 
          "Gagal mendaftar. Pastikan MySQL di XAMPP sudah ON dan data benar."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F6] flex flex-col items-center justify-center py-20 px-6">
      
      {/* Container Utama */}
      <div className="max-w-5xl w-full bg-white shadow-[0_30px_60px_rgba(0,0,0,0.12)] flex flex-col md:flex-row-reverse overflow-hidden border border-gray-100">
        
        {/* SISI KANAN: VISUAL */}
        <div className="md:w-1/2 bg-black p-16 flex flex-col justify-between text-white relative min-h-[600px]">
          <div className="relative z-10 space-y-8">
            <div className="space-y-3">
              <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.6em] block">
                Beauty Journey Starts Here
              </span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>
                Create Your <br /> Account
              </h2>
            </div>
            
            <div className="w-16 h-[1px] bg-[#D4AF37]"></div>
            
            <div className="space-y-6 text-white text-[14px] leading-relaxed">
              <p className="opacity-100 font-normal">
                Bergabunglah untuk mendapatkan akses penuh ke layanan reservasi prioritas kami. Nikmati kemudahan dalam mengatur jadwal kecantikan Anda dalam satu genggaman.
              </p>
              <ul className="space-y-3 text-[11px] text-gray-400 uppercase tracking-widest font-bold">
                <li>• Prioritas Booking</li>
                <li>• Riwayat Layanan</li>
                <li>• Update Promo Eksklusif</li>
              </ul>
            </div>
          </div>
          
          <div className="relative z-10 border-t border-white/20 pt-10 flex justify-between items-center">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-bold">
              Purnamadewi x Moonlash
            </p>
          </div>

          <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#B8860B]/10 blur-[120px] rounded-full"></div>
        </div>

        {/* SISI KIRI: FORM DAFTAR */}
        <div className="md:w-1/2 p-16 bg-white flex flex-col justify-center">
          <div className="mb-10">
            <h3 className="text-3xl font-serif text-black mb-3">Sign Up</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold">Daftar akun pelanggan baru</p>
          </div>

          <form className="space-y-6" onSubmit={handleRegister}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-black block">Full Name</label>
              <input 
                name="name"
                type="text" 
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Indah Puspa Dewi"
                className="w-full border-b-2 border-gray-100 py-3 text-sm outline-none focus:border-[#B8860B] transition-all font-medium text-black placeholder:text-gray-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-black block">Email Address</label>
              <input 
                name="email"
                type="email" 
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="indah@undiksha.ac.id"
                className="w-full border-b-2 border-gray-100 py-3 text-sm outline-none focus:border-[#B8860B] transition-all font-medium text-black placeholder:text-gray-300"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-black block">Password</label>
                <input 
                  name="password"
                  type="password" 
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full border-b-2 border-gray-100 py-3 text-sm outline-none focus:border-[#B8860B] transition-all font-medium text-black placeholder:text-gray-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-black block">Confirm</label>
                <input 
                  name="password_confirmation"
                  type="password" 
                  required
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full border-b-2 border-gray-100 py-3 text-sm outline-none focus:border-[#B8860B] transition-all font-medium text-black placeholder:text-gray-300"
                />
              </div>
            </div>

            <div className="pt-8 space-y-6">
              <button 
                type="submit"
                disabled={loading}
                className={`w-full bg-black text-[#D4AF37] py-5 text-[11px] font-bold uppercase tracking-[0.5em] hover:bg-[#B8860B] hover:text-white transition-all shadow-xl active:scale-[0.98] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? "Processing..." : "Create Account"}
              </button>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <p className="text-[11px] text-gray-400 font-medium">Sudah punya akun?</p>
                <Link to="/login" className="text-[11px] font-black text-[#B8860B] uppercase tracking-widest border-b-2 border-[#B8860B]/20 hover:border-[#B8860B] transition-all">
                  Masuk Sekarang
                </Link>
              </div>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;