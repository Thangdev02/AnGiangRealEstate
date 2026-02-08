import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Home = () => {
  const services = [
    {
      id: '01',
      title: 'Thiết Kế Kiến Trúc',
      desc: 'Từ ý tưởng sơ bộ đến bản vẽ kỹ thuật chi tiết cho các căn villa ven biển.',
      img: 'https://static.kienviet.net/storage/uploads/2025/01/thiet-ke-kien-truc-la-gi-ho-so-thiet-ke-kien-truc-bao-gom-nhung-loai-nao_1.jpg'
    },
    {
      id: '02',
      title: 'Thiết Kế Nội Thất',
      desc: 'Tạo ra không gian sống đẳng cấp, kết hợp hài hòa giữa hiện đại và bản sắc địa phương.',
      img: 'https://noithatmanhhe.vn/wp-content/uploads/2024/03/1-thiet-ke-noi-that-phong-cach-contemporary.jpg'
    },
    {
      id: '03',
      title: 'Quy Hoạch Cảnh Quan',
      desc: 'Thiết kế không gian xanh và tiện ích công cộng tối ưu hóa view biển Rạch Giá.',
      img: 'https://www.lmpdesign.vn/thumbs/1920x1080x1/upload/photo/picture1-inside-pc-5842.png'
    },
    {
      id: '04',
      title: 'Quản Lý Dự Án',
      desc: 'Giám sát và kiểm soát toàn bộ quá trình thi công đảm bảo tiến độ và chất lượng.',
      img: 'https://xhomesg.com.vn/wp-content/uploads/2023/03/cong-ty-quan-ly-du-an-xay-dung-xhome-sai-gon.png'
    }
  ]

  return (
    <div className="bg-white font-sans text-[#1a1a1a]">
      {/* --- HERO SECTION --- */}
      <section className="relative pb-20">
        <div className="relative w-full h-[900px] overflow-hidden group">
          <img 
            src="https://images.squarespace-cdn.com/content/v1/60a4a0911039da71057aa388/1621469132704-81I5R6L14M621KB56TH7/Billabong+Falls+001+Jaccob+McKay+Photography.jpg" 
            className="w-full h-full object-cover"
            alt="Kiến trúc hiện đại Rạch Giá"
          />
          <div className="absolute inset-0 bg-black/30" />
          
          {/* Hero Content */}
          <div className="absolute inset-0 flex flex-col justify-center px-12 md:px-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-white text-5xl md:text-7xl font-medium leading-tight mb-4">
                Thiết Kế Không Gian<br />Cảm Hứng & Bền Vững
              </h1>
              <p className="text-white/80 text-lg max-w-xl mb-8 leading-relaxed">
                Chúng tôi biến tầm nhìn thành những công trình kiến trúc vượt thời gian tại Rạch Giá, kết hợp thiết kế sáng tạo với công năng hoàn hảo.
              </p>
              <button className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all">
                Đăng Ký Tư Vấn Miễn Phí
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- ABOUT & STATS SECTION --- */}
      <section className="px-6 md:px-20 py-20 border-b border-gray-100">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-6">Về Chúng Tôi</h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-lg">
              Tại Apex Architects, chúng tôi tin rằng kiến trúc không chỉ là những tòa nhà; đó là việc tạo ra môi trường nâng tầm trải nghiệm sống của con người tại vùng đất Kiên Giang.
            </p>
            {/* Đối tác chiến lược địa phương */}
            <div className="flex flex-wrap items-center gap-8 opacity-40 grayscale">
              <span className="font-bold text-xl">PHU CUONG GROUP</span>
              <span className="font-bold text-xl">KIEN GIANG CONST</span>
              <span className="font-bold text-xl">RACH GIA URBAN</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-12 gap-x-8">
            <div>
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-gray-400 text-sm">Năm kinh nghiệm trong<br/>Kiến trúc & Xây dựng</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">120+</div>
              <div className="text-gray-400 text-sm">Dự án hoàn thành tại<br/>KĐT Phú Cường & lấn biển</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <div className="text-gray-400 text-sm">Tỉ lệ khách hàng<br/>hài lòng và quay lại</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">05+</div>
              <div className="text-gray-400 text-sm">Giải thưởng thiết kế<br/>vùng Đồng bằng Sông Cửu Long</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section className="px-6 md:px-20 py-24">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold">Dịch vụ chúng tôi cung cấp</h2>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </button>
            <button className="w-12 h-12 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center hover:bg-black transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold">
                  {item.id}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- PORTFOLIO BENTO GRID --- */}
      <section className="px-6 md:px-20 py-24 bg-[#fcfcfc]">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Hồ Sơ Năng Lực<br/>Kiến Trúc Tiên Phong</h2>
          <p className="text-gray-400 max-w-md">Khám phá các công trình tiêu biểu minh chứng cho cam kết về sự xuất sắc, đổi mới và sự hài lòng của khách hàng tại Rạch Giá.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
          {/* Left Large Column */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="flex-1 relative rounded-[32px] overflow-hidden group">
              <img src="https://xaydungagroup.com/wp-content/uploads/2024/05/photo_2024-06-14_09-29-43-2.jpg" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Văn phòng Phú Cường" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80">Trụ Sở Văn Phòng Rạch Giá</p>
              </div>
            </div>
          </div>

          {/* Center Column */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="h-3/5 relative rounded-[32px] overflow-hidden group">
              <img src="https://acihome.vn/uploads/15/kinh-nghiem-thiet-ke-nha-hang-bien-tu-chuyen-gia.jpg" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Nhà hàng biển Rạch Giá" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80">Nhà Hàng Ven Biển</p>
              </div>
            </div>
            <div className="h-2/5 relative rounded-[32px] overflow-hidden group">
              <img src="https://nld.mediacdn.vn/thumb_w/640/291774122806476800/2024/3/20/chung-cu-sophia-center1-1710926976749467651477.jpg" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Căn hộ cao cấp" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80">Căn Hộ Sophia Center</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <div className="flex-1 relative rounded-[32px] overflow-hidden group">
              <img src="https://pckg.com.vn/wp-content/uploads/2022/07/3-1.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Biệt thự sân vườn" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80">Biệt Thự Đảo Phú Gia</p>
              </div>
            </div>
            <button className="py-4 border border-gray-200 rounded-full font-medium hover:bg-white transition-all">
              Xem Thêm Dự Án
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home