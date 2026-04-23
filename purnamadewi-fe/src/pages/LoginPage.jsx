import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from 'sweetalert2';

const LoginPage = () => {
  // 1. State untuk menangkap input
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 2. Fungsi Submit Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:8000/api/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.access_token);
      localStorage.setItem("user", JSON.stringify(response.data.data));

      Swal.fire({
        title: 'WELCOME BACK',
        text: 'Login Berhasil! Selamat datang kembali.',
        icon: 'success',
        iconColor: '#B8860B', // Icon warna emas
        width: '350px', // <--- KUNCINYA: Lebar ramping biar gak kayak iklan
        confirmButtonText: 'CONTINUE',
        confirmButtonColor: '#000000',
        buttonsStyling: true,
        customClass: {
          popup: 'rounded-none border border-gray-100', // Kotak tajam
          title: 'font-serif tracking-[0.3em] text-lg mt-4', // Font Playfair ramping
          htmlContainer: 'text-[11px] uppercase tracking-widest text-gray-400', // Teks kecil elegan
          confirmButton: 'rounded-none px-10 py-3 text-[10px] font-bold tracking-[0.2em] uppercase'
        }
      }).then(() => {
        // === LOGIKA PINTU VIP SUPER ADMIN ===
        // Kalau emailnya admin, lempar ke Dashboard. Kalau bukan, lempar ke Home.
        if (email === "admin@purnamadewi.com") {
          window.location.href = "/admin/dashboard"; 
        } else {
          window.location.href = "/"; 
        }
      });

    } catch (error) {
      console.error("Login Gagal:", error.response?.data);

      Swal.fire({
        title: 'AUTH ERROR',
        text: error.response?.data?.message || 'Email atau Password salah, silakan cek kembali.',
        icon: 'error',
        confirmButtonColor: '#000000',
        customClass: {
          popup: 'rounded-none',
          title: 'font-serif tracking-[0.2em]',
          confirmButton: 'rounded-none px-10 py-3 text-[10px] font-bold tracking-[0.2em]'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F6] flex flex-col items-center justify-center py-20 px-6">
      
      {/* Container Utama */}
      <div className="max-w-5xl w-full bg-white shadow-[0_30px_60px_rgba(0,0,0,0.12)] flex flex-col md:flex-row overflow-hidden border border-gray-100">
        
        {/* SISI KIRI: VISUAL BRANDING */}
        <div className="md:w-1/2 bg-black p-16 flex flex-col justify-between text-white relative min-h-[600px]">
          <div className="relative z-10 space-y-8">
            <div className="space-y-3">
              <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.6em] block">
                Exclusive Access
              </span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>
                Welcome to <br /> Our Beauty Space
              </h2>
            </div>
            
            <div className="w-16 h-[1px] bg-[#D4AF37]"></div>
            
            <div className="space-y-6 text-white text-[14px] leading-relaxed">
              <p className="opacity-100 font-normal">
                Bergabunglah dalam komunitas kecantikan eksklusif kami. Kelola reservasi, lacak status booking makeup & nails, serta lihat riwayat kursus Anda secara mandiri.
              </p>
              <p className="italic text-gray-400 font-light text-sm">
                "Memberikan kemudahan layanan digital bagi Anda."
              </p>
            </div>
          </div>
          
          <div className="relative z-10 border-t border-white/20 pt-10 mt-12 flex justify-between items-center">
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-bold">
              Purnamadewi x Moonlash
            </p>
            <p className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">Est. 2026</p>
          </div>

          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#B8860B]/10 blur-[120px] rounded-full"></div>
        </div>

        {/* SISI KANAN: FORM */}
        <div className="md:w-1/2 p-16 bg-white flex flex-col justify-center">
          <div className="mb-12">
            <h3 className="text-3xl font-serif text-black mb-3">Sign In</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold">Gunakan akun pelanggan Anda</p>
          </div>

          <form className="space-y-8" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-black block">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="indah@undiksha.ac.id"
                className="w-full border-b-2 border-gray-100 py-3 text-sm outline-none focus:border-[#B8860B] transition-all font-medium text-black placeholder:text-gray-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-black block">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border-b-2 border-gray-100 py-3 text-sm outline-none focus:border-[#B8860B] transition-all font-medium text-black placeholder:text-gray-300"
              />
            </div>

            <div className="pt-8 space-y-6">
              <button 
                type="submit"
                disabled={loading}
                className={`w-full bg-black text-[#D4AF37] py-5 text-[11px] font-bold uppercase tracking-[0.5em] hover:bg-[#B8860B] hover:text-white transition-all shadow-xl active:scale-[0.98] ${loading ? 'opacity-50' : ''}`}
              >
                {loading ? "Authenticating..." : "Sign In"}
              </button>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <p className="text-[11px] text-gray-400 font-medium">Belum punya akun?</p>
                <Link to="/register" className="text-[11px] font-black text-[#B8860B] uppercase tracking-widest border-b-2 border-[#B8860B]/20 hover:border-[#B8860B] transition-all">
                  Daftar Sekarang
                </Link>
              </div>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;