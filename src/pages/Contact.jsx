import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    visitDate: '',
    visitTime: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
    setFormData({ name: '', phone: '', email: '', message: '', visitDate: '', visitTime: '' })
  }

  const contactDetails = [
    { title: 'VĂN PHÒNG', info: 'Đường 3/2, Phường Vĩnh Lạc, TP. Rạch Giá, Kiên Giang', sub: 'Trụ sở chính dự án' },
    { title: 'HOTLINE', info: '0297 123 4567', sub: 'Hỗ trợ 24/7' },
    { title: 'EMAIL', info: 'info@angiangrealestate.vn', sub: 'Phản hồi trong 24h' },
    { title: 'THỜI GIAN', info: '08:00 — 18:00', sub: 'Thứ 2 - Chủ Nhật' },
  ]

  return (
    <div className="bg-white text-[#1a1a1a] font-sans">
      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <span className="text-xs uppercase tracking-[0.4em] font-bold text-gray-400 mb-4 block">Get In Touch</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">
            Kết nối để kiến tạo<br />tương lai.
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl">
            Đội ngũ chuyên gia của An Giang Residence luôn sẵn sàng lắng nghe và đồng hành cùng bạn trên hành trình tìm kiếm không gian sống hoàn mỹ.
          </p>
        </motion.div>
      </section>

      {/* --- CONTACT INFO GRID --- */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-gray-100">
        {contactDetails.map((item, index) => (
          <div key={index} className="p-10 border-r border-b md:border-b-0 border-gray-100 last:border-r-0">
            <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-6">{item.title}</h3>
            <p className="text-lg font-bold mb-2 leading-tight">{item.info}</p>
            <p className="text-sm text-gray-400">{item.sub}</p>
          </div>
        ))}
      </section>

      {/* --- FORM & MAP SECTION --- */}
      <section className="flex flex-col lg:flex-row min-h-[800px]">
        {/* Left: Form */}
        <div className="w-full lg:w-1/2 p-6 md:p-20 border-r border-gray-100">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold mb-10">Đặt lịch tham quan dự án</h2>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group relative">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 block">Họ và Tên</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black outline-none transition-colors"
                    placeholder="Nguyễn Văn A"
                  />
                </div>
                <div className="group relative">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 block">Số Điện Thoại</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black outline-none transition-colors"
                    placeholder="09xx xxx xxx"
                  />
                </div>
              </div>

              <div className="group relative">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 block">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black outline-none transition-colors"
                  placeholder="name@email.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group relative">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 block">Ngày Tham Quan</label>
                  <input
                    type="date"
                    name="visitDate"
                    value={formData.visitDate}
                    onChange={handleChange}
                    className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black outline-none transition-colors"
                  />
                </div>
                <div className="group relative">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 block">Giờ Tham Quan</label>
                  <select
                    name="visitTime"
                    value={formData.visitTime}
                    onChange={handleChange}
                    className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black outline-none transition-colors appearance-none"
                  >
                    <option value="">Chọn khung giờ</option>
                    <option value="8:00 - 11:00">Sáng (8:00 - 11:00)</option>
                    <option value="14:00 - 17:00">Chiều (14:00 - 17:00)</option>
                  </select>
                </div>
              </div>

              <div className="group relative">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 block">Lời nhắn cho chúng tôi</label>
                <textarea
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full py-3 bg-transparent border-b border-gray-200 focus:border-black outline-none transition-colors resize-none"
                  placeholder="Bạn quan tâm loại căn hộ nào?"
                />
              </div>

              <button
                type="submit"
                className="group flex items-center gap-6 bg-[#1a1a1a] text-white px-10 py-5 rounded-full font-bold hover:bg-black transition-all"
              >
                GỬI YÊU CẦU
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-2 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>

              <AnimatePresence>
                {isSubmitted && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-green-600 font-bold text-sm italic"
                  >
                    ✓ Yêu cầu của bạn đã được gửi thành công!
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Right: Map/Image Placeholder */}
        <div className="w-full lg:w-1/2 relative min-h-[400px] bg-gray-50">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            alt="Vị trí dự án"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-20 h-20 bg-black rounded-full animate-ping absolute inset-0 opacity-20" />
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center relative z-10">
                <span className="text-white text-xs font-bold tracking-tighter">AN GIANG</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="px-6 md:px-20 py-32 bg-[#fafafa] rounded-[60px] m-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center italic">Câu hỏi thường gặp</h2>
          <div className="space-y-12">
            {[
              { q: 'Pháp lý dự án hiện tại ra sao?', a: 'Dự án đã có đầy đủ Giấy phép xây dựng và Giấy chứng nhận quyền sử dụng đất toàn khu. Sổ hồng sẽ được bàn giao sau 6-12 tháng kể từ khi nhận nhà.' },
              { q: 'Có ngân hàng nào hỗ trợ không?', a: 'Vietcombank và BIDV hỗ trợ vay lên đến 70% giá trị căn hộ với lãi suất ưu đãi trong 12 tháng đầu.' },
              { q: 'Khi nào có thể xem nhà mẫu?', a: 'Nhà mẫu luôn mở cửa từ 8:00 - 18:00 hàng ngày tại địa chỉ dự án. Vui lòng đăng ký trước để được phục vụ tốt nhất.' }
            ].map((faq, i) => (
              <div key={i} className="border-b border-gray-200 pb-8 last:border-0">
                <h4 className="text-xl font-bold mb-4">{faq.q}</h4>
                <p className="text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact