import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const ArticlesPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/articles");
        setArticles(res.data);
      } catch (err) {
        console.error("Gagal memuat artikel", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center italic text-gray-400 font-serif">
      Gathering beauty stories...
    </div>
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header Lebih Simpel */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">Our Journal</span>
          <h1 className="text-4xl font-serif mt-2 mb-4 tracking-tight">BEAUTY INSIGHTS</h1>
          <div className="w-12 h-[1px] bg-[#B8860B] mx-auto"></div>
        </div>

        {articles.length === 0 ? (
          <p className="text-center text-gray-400 italic font-serif">Belum ada cerita untuk dibagikan.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {articles.map((art) => (
              <Link to={`/articles/${art.id}`} key={art.id} className="group flex flex-col">
                {/* Thumbnail dengan Aspect Ratio yang Pas */}
                <div className="aspect-[4/3] overflow-hidden bg-gray-200 mb-5 shadow-sm">
                  <img 
                    src={`http://localhost:8000/storage/${art.image}`} 
                    alt={art.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
                  />
                </div>
                
                {/* Info & Tulisan */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#B8860B]">Beauty</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-[9px] uppercase tracking-widest text-gray-400">
                      {new Date(art.created_at).toLocaleDateString('id-ID', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  
                  <h2 className="text-xl font-serif text-black uppercase leading-snug group-hover:text-[#B8860B] transition-colors">
                    {art.title}
                  </h2>
                  
                  <p className="text-gray-500 text-xs line-clamp-2 font-light leading-relaxed">
                    {art.content}
                  </p>
                  
                  <div className="pt-3 flex items-center justify-between">
                    <span className="text-[8px] uppercase tracking-tighter text-gray-400 italic">By {art.author || 'Purnamadewi'}</span>
                    <span className="text-[9px] font-bold border-b border-black pb-0.5 group-hover:text-[#B8860B] group-hover:border-[#B8860B] transition-all">
                      READ MORE
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlesPage;