import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import VirtualTour360 from '../components/VirtualTour360'

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)

  const categories = [
    { id: 'all', label: 'Tất Cả' },
    { id: 'exterior', label: 'Ngoại Thất' },
    { id: 'interior', label: 'Nội Thất' },
    { id: 'amenities', label: 'Tiện Ích' },
    { id: 'landscape', label: 'Cảnh Quan' },
  ]

  const images = [
    { id: 1, category: 'exterior', title: 'Toàn cảnh Phú Cường', url: '/StreetView1.jpg', is360: true },
    { id: 2, category: 'interior', title: 'Phòng khách Master', description: 'Phong cách tối giản đương đại', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974' },
    { id: 3, category: 'amenities', title: 'Hồ bơi vô cực', description: 'Tầm nhìn 360 độ vịnh Rạch Giá', url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070' },
    { id: 4, category: 'landscape', title: 'Công viên trung tâm', description: 'Hệ sinh thái xanh nội khu', url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1932' },
  ]

  const filteredImages = selectedCategory === 'all'
    ? images
    : images.filter(img => img.category === selectedCategory)

  return (
    <div className="bg-white text-[#1a1a1a]">
      {/* Header & Filter giữ nguyên */}
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-gray-100">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Visual Experience</h1>
      </section>

      <nav className="sticky top-[80px] z-30 bg-white/80 backdrop-blur-md py-6 px-6 md:px-20 border-b border-gray-100">
        <div className="flex gap-8">
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`font-bold ${selectedCategory === cat.id ? 'text-black' : 'text-gray-400'}`}>
              {cat.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Grid danh sách ảnh */}
      <section className="px-6 md:px-20 py-20">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((img) => (
            <motion.div
              key={img.id}
              layout
              onClick={() => setSelectedImage(img)}
              className="relative rounded-[32px] overflow-hidden cursor-pointer group"
            >
              <img src={img.url} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold">{img.is360 ? "XEM 360°" : "XEM ẢNH"}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX MODAL DUY NHẤT */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center"
          >
            {/* Thanh điều khiển */}
            <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-[1001]">
              <div className="text-white">
                <h2 className="text-3xl font-bold">{selectedImage.title}</h2>
                <p className="text-white/60">{selectedImage.description}</p>
              </div>
              <button 
                onClick={() => setSelectedImage(null)}
                className="group flex items-center gap-4 text-white/70 hover:text-white transition-all bg-white/10 px-6 py-3 rounded-full backdrop-blur-md"
              >
                <span className="font-bold tracking-widest">THOÁT</span>
                <div className="w-6 h-6 flex items-center justify-center">✕</div>
              </button>
            </div>

            {/* Nội dung chính */}
            <div className="w-full h-full relative">
              {selectedImage.is360 ? (
                <VirtualTour360 imageUrl={selectedImage.url} />
              ) : (
                <div className="w-full h-full p-10 flex items-center justify-center">
                   <img src={selectedImage.url} className="max-w-full max-h-full object-contain shadow-2xl rounded-lg" />
                </div>
              )}
            </div>

            <div className="absolute bottom-10 right-10 z-[1001] opacity-20 text-white font-bold italic">
               AN GIANG RESIDENCE
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery