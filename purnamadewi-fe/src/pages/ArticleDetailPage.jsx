import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const ArticleDetailPage = () => {
  const { id } = useParams(); 
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        // Pastikan URL API ini benar sesuai Laravel kamu
        const res = await axios.get(`http://localhost:8000/api/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        console.error("Gagal ambil detail artikel", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchArticle();
    window.scrollTo(0, 0); 
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-white flex items-center justify-center italic text-gray-400 font-serif">
      Opening the story...
    </div>
  );

  if (!article) return (
    <div className="min-h-screen flex flex-col items-center justify-center font-serif italic text-gray-500">
      <p>Artikel tidak ditemukan.</p>
      <Link to="/artikel" className="mt-4 border-b border-black text-[10px] font-bold uppercase tracking-widest text-black">Back to Journal</Link>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Image Section */}
      <div className="relative h-[65vh] w-full overflow-hidden bg-gray-900">
        <img 
          src={`http://localhost:8000/storage/${article.image}`} 
          className="w-full h-full object-cover opacity-60" 
          alt={article.title} 
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
          <span className="text-[10px] uppercase tracking-[0.5em] mb-4 bg-[#B8860B] px-4 py-1">Journal</span>
          <h1 className="text-4xl md:text-6xl font-serif max-w-4xl uppercase leading-tight tracking-tight">
            {article.title}
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto py-20 px-6">
        <div className="flex justify-between items-center mb-12 border-b border-gray-100 pb-8">
          <div>
            <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1">Written By</p>
            <p className="font-serif italic text-black">{article.author || 'Purnamadewi Editorial'}</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] uppercase tracking-widest text-gray-400 mb-1">Published On</p>
            <p className="font-serif italic text-black">
              {new Date(article.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Text Content */}
        <div className="article-content">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg font-light">
            {article.content}
          </p>
        </div>

        <div className="mt-20 pt-10 border-t border-gray-100 flex justify-between items-center">
          <Link to="/artikel" className="text-[10px] font-bold uppercase tracking-widest hover:text-[#B8860B] transition-colors">
            ← Back to all articles
          </Link>
          <div className="flex gap-4">
             <div className="w-8 h-[1px] bg-gray-300 self-center"></div>
             <span className="text-[9px] italic text-gray-400 font-serif">Purnamadewi Makeup</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetailPage;