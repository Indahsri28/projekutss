import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (token && user) {
      setIsLoggedIn(true);
      setUserName(user.name);
    }
  }, []);

  const handleLogout = () => {
    setIsOpen(false);

    Swal.fire({
      title: 'KELUAR',
      text: "Apakah Anda yakin ingin mengakhiri sesi kecantikan Anda saat ini?",
      icon: 'warning',
      iconColor: '#B8860B',
      showCancelButton: true,
      confirmButtonColor: '#000000',
      cancelButtonColor: '#555555', 
      confirmButtonText: 'YA, KELUAR',
      cancelButtonText: 'BATAL',
      reverseButtons: true,
      
      customClass: {
        popup: 'rounded-none border border-gray-200',
        title: 'font-serif tracking-[0.2em] text-2xl',
        confirmButton: 'rounded-none px-8 py-3 text-[10px] font-bold tracking-[0.2em] order-2',
        cancelButton: 'rounded-none px-8 py-3 text-[10px] font-bold tracking-[0.2em] text-black border border-black bg-transparent hover:bg-gray-50 order-1',
      }
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsLoggedIn(false);
        navigate("/login");

        Swal.fire({
          title: 'BERHASIL KELUAR',
          text: 'Sampai jumpa kembali di Purnamadewi Makeup.',
          icon: 'success',
          iconColor: '#B8860B',
          confirmButtonColor: '#000000',
          customClass: {
            popup: 'rounded-none border border-gray-200',
            title: 'font-serif tracking-[0.2em] text-2xl',
            confirmButton: 'rounded-none px-8 py-3 text-[10px] font-bold tracking-[0.2em]', 
          }
        });
      }
    });
  };

  const menuItems = [
    { name: "Beranda", path: "/" },
    { name: "Katalog", path: "/katalog" },
    { name: "Reservasi", path: "/booking" },
    { name: "Artikel", path: "/artikel" },
    { name: "Kursus", path: "/kursus" },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-[100] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex flex-col items-center group no-underline">
          <span className="text-lg md:text-[22px] font-serif tracking-[0.15em] text-black" 
                style={{ fontFamily: "'Playfair Display', serif" }}>
            Purnamadewi Makeup
          </span>
          <div className="flex items-center justify-center w-full mt-1">
            <div className="h-[1px] w-6 bg-[#8B6E1C]/40"></div>
            <span className="text-[9px] tracking-[0.2em] font-bold text-[#8B6E1C] px-2 uppercase">
              x Moonlash Beauty
            </span>
            <div className="h-[1px] w-6 bg-[#8B6E1C]/40"></div>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.path} 
                  className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 hover:text-[#8B6E1C] transition-colors">
              {item.name}
            </Link>
          ))}
          
          {isLoggedIn ? (
            <div className="flex items-center gap-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B6E1C]">
                Hai, {userName.split(' ')[0]}
              </span>
              <button 
                onClick={handleLogout}
                className="border border-black px-6 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all"
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link to="/login" className="border border-black px-8 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              Masuk
            </Link>
          )}
        </div>

        {/* HAMBURGER BUTTON (Mobile) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
        >
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <div className={`md:hidden absolute top-24 left-0 w-full bg-white border-b border-gray-100 shadow-xl transition-all duration-300 ease-in-out origin-top ${isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col p-8 space-y-6 bg-[#FAF9F6]">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              onClick={() => setIsOpen(false)}
              className="text-sm font-bold uppercase tracking-[0.4em] text-gray-700 border-l-2 border-transparent hover:border-[#8B6E1C] hover:pl-4 transition-all"
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-100">
            {isLoggedIn ? (
              <button 
                onClick={handleLogout}
                className="block w-full bg-black text-[#D4AF37] text-center py-4 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-[#8B6E1C]"
              >
                Keluar ({userName.split(' ')[0]})
              </button>
            ) : (
              <Link 
                to="/login" 
                onClick={() => setIsOpen(false)}
                className="block w-full bg-black text-[#D4AF37] text-center py-4 text-[10px] font-bold uppercase tracking-[0.4em]"
              >
                Masuk
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;