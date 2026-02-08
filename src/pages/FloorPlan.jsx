import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import RealTimeEnvironment from '../components/RealTimeEnvironment' // Đường dẫn tới file bạn đã tạo

const FloorPlan = () => {
  const [selectedFloor, setSelectedFloor] = useState(8)
  const [hoveredUnit, setHoveredUnit] = useState(null)
  const [selectedUnit, setSelectedUnit] = useState(null)
  
  // 1. Thêm State để điều chỉnh giờ (Time Travel)
  const [simulationHour, setSimulationHour] = useState(new Date().getHours())
  // Giả lập dữ liệu căn hộ chuẩn
  const units = [
    { id: '01', type: '3 BR', area: '112.5 m²', view: 'Sea View', status: 'Available', price: '5.2 tỷ', path: "M40,40 h80 v100 h-80 z" },
    { id: '02', type: '2 BR', area: '78.2 m²', view: 'City View', status: 'Available', price: '3.8 tỷ', path: "M125,40 h60 v100 h-60 z" },
    { id: '03', type: '2 BR', area: '82.1 m²', view: 'City View', status: 'Sold Out', path: "M190,40 h60 v100 h-60 z" },
    { id: '05', type: '3 BR', area: '120.4 m²', view: 'Corner - Sea View', status: 'Available', price: '6.1 tỷ', path: "M255,40 h80 v100 h-80 z" },
    { id: '06', type: '1 BR', area: '45.0 m²', view: 'Garden View', status: 'Available', price: '2.1 tỷ', path: "M40,145 h100 v60 h-100 z" },
    { id: '08', type: 'Studio', area: '38.5 m²', view: 'Internal View', status: 'Sold Out', path: "M235,145 h100 v60 h-100 z" },
  ]

 return (
    <div className="bg-white min-h-screen pt-32 pb-20 px-6 md:px-20 font-sans">
      <div className="max-w-[1600px] mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-gray-400 block mb-4">Interactive Lighting</span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
              Mặt bằng <span className="italic font-light text-gray-300">Tầng {selectedFloor}</span>
            </h1>
          </motion.div>

          {/* 2. Thanh trượt chọn giờ - Giúp khách xem hướng nắng */}
          <div className="bg-gray-50 px-6 py-4 rounded-[30px] border border-gray-100 flex flex-col items-center gap-2">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">
              Mô phỏng hướng nắng: {simulationHour}:00
            </span>
            <input 
              type="range" min="0" max="23" 
              value={simulationHour}
              onChange={(e) => setSimulationHour(parseInt(e.target.value))}
              className="w-40 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
            />
          </div>

          <div className="flex bg-gray-50 p-2 rounded-full border border-gray-100">
            {[7, 8, 9, 10, 11].map((floor) => (
              <button key={floor} onClick={() => setSelectedFloor(floor)} className={`w-12 h-12 rounded-full text-sm font-bold transition-all ${selectedFloor === floor ? 'bg-black text-white' : 'hover:bg-gray-200'}`}>
                {floor}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* --- SƠ ĐỒ MẶT BẰNG (Bọc RealTimeEnvironment ở đây) --- */}
          <div className="lg:col-span-8 relative">
            <RealTimeEnvironment manualHour={simulationHour}>
              <div className="bg-[#fafafa] rounded-[60px] p-8 md:p-20 border border-gray-100 relative overflow-hidden transition-colors duration-1000">
                <div className="absolute top-10 left-10 flex flex-col gap-2">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">Hướng biển (Bắc)</span>
                  <div className="w-px h-10 bg-gray-200 ml-4"></div>
                </div>

                <svg viewBox="0 0 380 250" className="w-full h-auto drop-shadow-3xl transform hover:scale-[1.01] transition-transform duration-700">
                  <rect x="145" y="145" width="85" height="40" rx="4" fill="#eee" />
                  <text x="175" y="170" fontSize="8" className="fill-gray-400 font-bold uppercase tracking-tighter">Elevators</text>

                  {units.map((unit) => (
                    <g key={unit.id} onMouseEnter={() => setHoveredUnit(unit.id)} onMouseLeave={() => setHoveredUnit(null)} onClick={() => setSelectedUnit(unit)} className="cursor-pointer">
                      <motion.path
                        d={unit.path}
                        animate={{ fill: unit.status === 'Sold Out' ? '#f3f4f6' : (hoveredUnit === unit.id ? '#1a1a1a' : '#fff') }}
                        stroke={hoveredUnit === unit.id ? '#000' : '#e5e7eb'}
                        strokeWidth="1"
                      />
                      <text x={parseInt(unit.path.match(/\d+/g)[0]) + 20} y={parseInt(unit.path.match(/\d+/g)[1]) + 40} fontSize="10" className={`pointer-events-none font-bold transition-colors ${hoveredUnit === unit.id ? 'fill-white' : 'fill-gray-300'}`}>
                        {unit.id}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* Chú thích màu sắc */}
                <div className="mt-12 flex gap-8 justify-center border-t border-gray-100 pt-8 text-black">
                   <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase"><span className="w-2 h-2 rounded-full border border-gray-200"></span> Trống</div>
                   <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase"><span className="w-2 h-2 rounded-full bg-gray-200"></span> Đã bán</div>
                   <div className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase"><span className="w-2 h-2 rounded-full bg-black"></span> Đang chọn</div>
                </div>
              </div>
            </RealTimeEnvironment>
            
            {/* Hiệu ứng bóng đổ động bên dưới sơ đồ (Option) */}
            <div className={`absolute inset-0 pointer-events-none rounded-[60px] shadow-inner transition-opacity duration-1000 ${simulationHour > 18 || simulationHour < 6 ? 'opacity-30' : 'opacity-0'} bg-blue-900/10`}></div>
          </div>

          {/* --- PANEL THÔNG TIN (COL 4) --- */}
          <div className="lg:col-span-4 sticky top-32">
            <AnimatePresence mode="wait">
              {selectedUnit ? (
                <motion.div
                  key={selectedUnit.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  className="bg-white border border-gray-100 shadow-2xl rounded-[40px] overflow-hidden"
                >
                  <div className="p-10 bg-black text-white">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-[10px] tracking-[0.3em] opacity-50 uppercase font-bold">Unit Number</span>
                      <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase ${selectedUnit.status === 'Available' ? 'bg-green-500' : 'bg-red-500'}`}>
                        {selectedUnit.status}
                      </span>
                    </div>
                    <div className="text-8xl font-bold tracking-tighter italic">#{selectedUnit.id}</div>
                  </div>

                  <div className="p-10 space-y-8">
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Diện tích</p>
                        <p className="text-xl font-bold">{selectedUnit.area}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Loại căn</p>
                        <p className="text-xl font-bold">{selectedUnit.type}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Hướng nhìn (View)</p>
                      <p className="text-lg font-medium">{selectedUnit.view}</p>
                    </div>

                    <div className="pt-8 border-t border-gray-100 flex justify-between items-end">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Giá dự kiến</p>
                        <p className="text-3xl font-bold text-black">{selectedUnit.price}</p>
                      </div>
                      <button className="bg-black text-white w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                        →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-[500px] rounded-[40px] border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-12 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Chọn vị trí căn hộ</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">Vui lòng chọn một căn hộ trên sơ đồ để xem thông số kỹ thuật và báo giá chi tiết.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FloorPlan