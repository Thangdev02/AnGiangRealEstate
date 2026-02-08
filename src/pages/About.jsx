import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const About = () => {
  const projectInfo = [
    { label: 'Tên dự án', value: 'An Giang Residence' },
    { label: 'Vị trí', value: 'Đường 3/2, Phường Vĩnh Lạc, TP. Rạch Giá' },
    { label: 'Quy mô', value: '8.000 m² diện tích, 120 căn hộ cao cấp' },
    { label: 'Chủ đầu tư', value: 'Công ty Bất Động Sản An Giang' },
    { label: 'Tiến độ', value: 'Đã hoàn thiện 75%, dự kiến bàn giao Q4/2026' },
    { label: 'Pháp lý', value: 'Sổ hồng riêng, đầy đủ giấy tờ pháp lý' },
  ]

  const highlights = [
    {
      title: 'Kiến Trúc Sang Trọng',
      description: 'Thiết kế hiện đại kết hợp hài hòa giữa không gian xanh và công nghệ thông minh, tạo nên môi trường sống lý tưởng cho mọi gia đình.',
      features: ['Nội thất cao cấp', 'Smart home tích hợp', 'Ban công rộng rãi', 'Tầm nhìn panorama'],
      img: 'https://bphouse.vn/wp-content/uploads/2025/11/mau-biet-thu-hien-dai-07.jpg'
    },
    {
      title: 'Vị Trí Đắc Địa',
      description: 'Tọa lạc tại trung tâm thành phố Rạch Giá, kết nối thuận tiện với các trục đường chính và tiện ích công cộng.',
      features: ['Gần trường học quốc tế', 'Bệnh viện đa khoa 500m', 'Trung tâm thương mại 1km', 'Công viên ven sông 300m'],
      img: 'https://static-images.vnncdn.net/vps_images_publish/000001/000003/2025/8/8/vi-tri-dac-dia-kien-tao-da-gia-tri-cho-to-hop-can-ho-sun-group-538.jpg?width=0&s=caG7DPfRgi0MMnv9gYRLzw'
    },
    {
      title: 'Tiện Ích Đẳng Cấp',
      description: 'Hệ sinh thái tiện ích hoàn chỉnh phục vụ mọi nhu cầu sinh hoạt, giải trí và chăm sóc sức khỏe của cư dân.',
      features: ['Hồ bơi vô cực', 'Phòng gym hiện đại', 'Khu BBQ & Sky Bar', 'Sân chơi trẻ em'],
      img: 'https://cdn3.ivivu.com/2024/09/cam-nang-du-lich-kien-giang-ivivu1.jpg'
    },
  ]

  const timeline = [
    { year: '2024', event: 'Khởi công dự án', status: 'completed' },
    { year: 'Q2/2025', event: 'Hoàn thiện phần thô', status: 'completed' },
    { year: 'Q4/2025', event: 'Hoàn thiện nội thất', status: 'current' },
    { year: 'Q4/2026', event: 'Bàn giao căn hộ', status: 'upcoming' },
  ]

  return (
    <div className="bg-white text-[#1a1a1a] font-sans">
      {/* --- HERO SECTION --- */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh4.googleusercontent.com/proxy/IF08uCogL_HIT1f-ToRku6mA47tnIK9qTX1d1X9jOrtorWsH5QGzhrWCgnPbwTXNWiGT8VcgazBG-e3d0b86qsWos8VFhti4DOyQw3WQto7KYRkLFOhOa1OMf76r" 
            className="w-full h-full object-cover"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white/80 uppercase tracking-[0.3em] text-sm mb-4 block">Premium Real Estate</span>
            <h1 className="text-white text-6xl md:text-8xl font-bold leading-tight mb-6">
              AN GIANG<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">RESIDENCE</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              Biểu tượng thượng lưu mới tại trung tâm Rạch Giá, nơi thiết kế đương đại giao thoa cùng nhịp sống bản địa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- PROJECT INFO BENTO GRID --- */}
      <section className="px-6 md:px-20 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projectInfo.map((info, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white/90 backdrop-blur-xl p-8 rounded-[32px] border border-gray-100 shadow-sm"
            >
              <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 font-bold">{info.label}</div>
              <div className="text-lg font-semibold text-[#1a1a1a]">{info.value}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- HIGHLIGHTS (STORYTELLING) --- */}
      <section className="px-6 md:px-20 py-32">
        <div className="max-w-4xl mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">Trải nghiệm đặc quyền<br/>sống khác biệt</h2>
          <div className="w-20 h-1 bg-[#1a1a1a] rounded-full"/>
        </div>

        <div className="space-y-32">
          {highlights.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}
            >
              <div className="w-full md:w-1/2 aspect-[4/5] rounded-[40px] overflow-hidden">
                <img src={item.img} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" alt={item.title} />
              </div>
              <div className="w-full md:w-1/2 space-y-8">
                <span className="text-5xl font-light text-gray-200">0{index + 1}</span>
                <h3 className="text-4xl font-bold">{item.title}</h3>
                <p className="text-gray-500 text-lg leading-relaxed">{item.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  {item.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-[#1a1a1a] rounded-full" />
                      <span className="text-sm font-medium">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- TIMELINE SECTION --- */}
      <section className="bg-[#f8f8f8] px-6 md:px-20 py-32 rounded-[60px]">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Lộ trình phát triển</h2>
          <p className="text-gray-400">Cam kết tiến độ và chất lượng từ chủ đầu tư</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {timeline.map((item, index) => (
            <div key={index} className="relative group">
              <div className="mb-6 flex items-center">
                <div className={`w-4 h-4 rounded-full ${item.status === 'completed' ? 'bg-black' : item.status === 'current' ? 'bg-blue-500 animate-pulse' : 'bg-gray-300'}`} />
                <div className="flex-1 h-[1px] bg-gray-200" />
              </div>
              <div className="text-2xl font-bold mb-2">{item.year}</div>
              <div className="text-gray-900 font-medium mb-2">{item.event}</div>
              <div className={`text-xs uppercase tracking-widest font-bold ${item.status === 'completed' ? 'text-gray-400' : 'text-blue-500'}`}>
                {item.status === 'completed' ? 'Đã hoàn thành' : item.status === 'current' ? 'Đang triển khai' : 'Dự kiến'}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="px-6 md:px-20 py-32 text-center">
        <div className="bg-[#1a1a1a] rounded-[50px] py-24 px-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
          <div className="relative z-10">
            <h2 className="text-white text-4xl md:text-6xl font-bold mb-8">
              Sở hữu căn hộ<br/>mơ ước tại Rạch Giá
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/lien-he" className="bg-white text-black px-10 py-5 rounded-full font-bold hover:bg-gray-100 transition-all">
                Nhận Báo Giá Chi Tiết
              </Link>
              <Link to="/thu-vien-anh" className="border border-white/20 text-white px-10 py-5 rounded-full font-bold hover:bg-white/10 transition-all">
                Xem Thực Tế 360°
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About