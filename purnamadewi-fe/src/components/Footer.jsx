import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-6 border-t border-[#D4AF37]/20">
      <div className="max-w-6xl mx-auto">
        {/* Konten Utama */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand - Lebih Padat */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h3 className="text-lg font-serif tracking-[0.2em] uppercase">
              Purnamadewi <span className="italic font-normal lowercase text-[#D4AF37]">x</span> Moonlash
            </h3>
            <p className="text-gray-400 text-[11px] leading-relaxed max-w-xs italic opacity-80">
              "Menghadirkan keindahan melalui seni rias wajah dan perawatan kecantikan profesional di Bali."
            </p>
          </div>

          {/* Navigasi */}
          <div className="space-y-3">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#D4AF37]">Navigasi</h4>
            <ul className="space-y-2 text-[9px] uppercase tracking-widest text-gray-400">
              <li><Link to="/katalog" className="hover:text-white transition-colors">Katalog</Link></li>
              <li><Link to="/kursus" className="hover:text-white transition-colors">Akademi</Link></li>
              <li><Link to="/booking" className="hover:text-white transition-colors">Reservasi</Link></li>
            </ul>
          </div>

          {/* Media Sosial */}
          <div className="space-y-3">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#D4AF37]">Media Sosial</h4>
            <ul className="space-y-2 text-[9px] uppercase tracking-widest text-gray-400">
              <li>
                <a 
                  href="https://www.instagram.com/purnamadewi_makeup?igsh=MW9nZ3UzcnRjd3diOQ==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram Makeup
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/moonlash.beauty__?igsh=MWtmd2V0enA5YzVnNg==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram Moonlash
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Garis Pemisah Halus */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[8px] uppercase tracking-[0.4em] text-gray-500">
            © 2026 Purnamadewi Makeup Artistry Singaraja
          </p>
          {/* Link Instagram Pembuat */}
          <a 
            href="https://www.instagram.com/indahsripuspadew?igsh=MXVyeWx5YXBycjNydg=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-[8px] uppercase tracking-[0.4em] text-[#D4AF37] font-bold hover:text-white transition-all underline-offset-4 hover:underline"
          >
            Dibuat oleh Indah Sri Puspa
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;