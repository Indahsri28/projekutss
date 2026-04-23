import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import KatalogPage from "./pages/KatalogPage";
import BookingPage from "./pages/BookingPage";
import KatalogDetailPage from "./pages/KatalogDetailPage";
import KursusPage from "./pages/KursusPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ArticlesPage from "./pages/ArticlesPage";
import ArticleDetailPage from "./pages/ArticleDetailPage";

// --- IMPORT HALAMAN ADMIN ---
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCatalog from "./pages/admin/AdminCatalog";
import AdminArticles from "./pages/admin/AdminArticles";
import AdminAvailability from "./pages/admin/AdminAvailability";
import AdminCourses from "./pages/admin/AdminCourses";

// Komponen pembungkus untuk mengatur tampilan Navbar & Footer
const AppContent = () => {
  const location = useLocation();
  
  // Logika: Cek apakah path saat ini dimulai dengan "/admin"
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFD]">
      {/* Navbar HANYA muncul jika BUKAN halaman admin */}
      {!isAdminPage && <Navbar />}

      <main className="flex-grow">
        <Routes>
          {/* --- RUTE PUBLIK --- */}
          <Route path="/" element={<HomePage />} />
          <Route path="/katalog" element={<KatalogPage />} />
          <Route path="/katalog/:id" element={<KatalogDetailPage />} />
          <Route path="/kursus" element={<KursusPage />} /> 
          
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* --- BAGIAN ARTIKEL --- */}
          <Route path="/artikel" element={<ArticlesPage />} />
          <Route path="/articles/:id" element={<ArticleDetailPage />} />
          
          {/* --- ADMIN ROUTES --- */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/catalog" element={<AdminCatalog />} />
          <Route path="/admin/articles" element={<AdminArticles />} />
          <Route path="/admin/availability" element={<AdminAvailability />} />
          <Route path="/admin/courses" element={<AdminCourses />} />

          {/* Catch-all: Kalau rute ngasal, lempar ke Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      {/* Footer HANYA muncul jika BUKAN halaman admin */}
      {!isAdminPage && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;