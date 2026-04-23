const ServiceCard = ({ service, onBooking }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:border-gold-500 transition-all duration-300 group">
      <div className="p-6">
        <span className="text-[10px] font-bold tracking-widest bg-black text-white px-3 py-1 rounded-sm uppercase">
          {service.category.name}
        </span>
        <h3 className="text-xl font-serif font-bold text-black mt-4 group-hover:text-gold-600 transition-colors">
          {service.name}
        </h3>
        <p className="text-gray-400 text-sm mt-2 leading-relaxed italic line-clamp-2">
          {service.description}
        </p>
        <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-50">
          <span className="text-lg font-bold text-black">
            Rp {service.price.toLocaleString('id-ID')}
          </span>
          {/* Tambahkan onClick di sini */}
          <button 
            onClick={() => onBooking(service)}
            className="bg-black text-white px-5 py-2 text-xs font-bold tracking-widest uppercase hover:bg-gold-600 transition-colors duration-300 active:scale-95"
          >
            Booking Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;