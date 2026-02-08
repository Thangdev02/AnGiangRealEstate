import { motion } from 'framer-motion'

const Progress = () => {
  const updates = [
    {
      date: 'Tháng 02, 2026',
      title: 'Cất nóc tháp Sapphire',
      description: 'Chính thức hoàn thiện phần thô tầng 25, vượt tiến độ 15 ngày so với kế hoạch.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80',
      status: 'Completed'
    },
    {
      date: 'Tháng 12, 2025',
      title: 'Hoàn thiện mặt ngoài tầng 10',
      description: 'Lắp đặt hệ thống kính Low-E chống nhiệt và sơn phủ mặt ngoài tháp Ruby.',
      image: 'https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80',
      status: 'Completed'
    },
    {
      date: 'Tháng 08, 2025',
      title: 'Khai trương căn hộ mẫu',
      description: 'Đón tiếp hơn 500 lượt khách tham quan trong tuần đầu tiên tại Rạch Giá.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80',
      status: 'Completed'
    }
  ]

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        {/* --- HEADER --- */}
        <header className="mb-24 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] uppercase tracking-[0.6em] font-bold text-gray-400 block mb-4"
          >
            Real-time Updates
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter"
          >
            Tiến độ <span className="italic font-light text-gray-300">Dự án</span>
          </motion.h1>
        </header>

        {/* --- TIMELINE --- */}
        <div className="relative">
          {/* Đường line trung tâm (chỉ hiện trên desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-100 -translate-x-1/2" />

          <div className="space-y-32">
            {updates.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}
              >
                {/* Ảnh tiến độ */}
                <div className="w-full md:w-1/2">
                  <div className="aspect-[4/3] rounded-[40px] overflow-hidden bg-gray-100 shadow-2xl">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 hover:scale-100"
                    />
                  </div>
                </div>

                {/* Nội dung văn bản */}
                <div className="w-full md:w-1/2 text-left">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-bold tracking-widest text-gray-400">{item.date}</span>
                    <div className="h-px w-8 bg-gray-200" />
                    <span className="text-[10px] font-bold text-green-600 uppercase">✓ {item.status}</span>
                  </div>
                  <h3 className="text-3xl font-bold mb-6 leading-tight">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed mb-8">
                    {item.description}
                  </p>
                  <button className="text-[10px] font-bold tracking-[0.2em] uppercase border-b border-black pb-2 hover:text-gray-400 hover:border-gray-400 transition-all">
                    Xem báo cáo chi tiết
                  </button>
                </div>

                {/* Điểm mốc trên đường line (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-black z-10 shadow-[0_0_0_10px_rgba(255,255,255,1)]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- DỰ KIẾN TƯƠNG LAI --- */}
        <section className="mt-48 p-12 md:p-20 bg-gray-50 rounded-[60px] text-center border border-gray-100">
           <h4 className="text-sm font-bold tracking-[0.3em] text-gray-400 uppercase mb-6">Mục tiêu tiếp theo</h4>
           <div className="text-3xl md:text-5xl font-bold italic mb-12">Bàn giao căn hộ Quý IV/2026</div>
           <div className="w-full max-w-2xl mx-auto bg-gray-200 h-1 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '75%' }}
                className="h-full bg-black"
                transition={{ duration: 2, ease: "easeOut" }}
              />
           </div>
           <p className="mt-6 text-xs font-medium text-gray-500">Dự án đã hoàn thành 75% tổng khối lượng công việc</p>
        </section>
      </div>
    </div>
  )
}

export default Progress