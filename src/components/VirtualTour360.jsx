import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

// --- 1. COMPONENT 360 (Nên để riêng để dễ quản lý) ---
const VirtualTour360 = ({ imageUrl }) => {
  const viewerRef = useRef(null)

  useEffect(() => {
    // Đảm bảo Pannellum đã tải xong từ index.html
    if (window.pannellum && viewerRef.current) {
      window.pannellum.viewer('panorama-container', {
        type: 'equirectangular',
        panorama: imageUrl,
        autoLoad: true,
        showControls: false,
        mouseZoom: true,
      })
    }
  }, [imageUrl])

  return (
    <div className="relative w-full h-full bg-black">
      <div id="panorama-container" ref={viewerRef} className="w-full h-full" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none z-50">
        <div className="bg-black/40 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 text-white/70 text-sm flex items-center gap-3">
          <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0V12m-3-2.5l3-3m0 3V4a1.5 1.5 0 113 0v5M9 12l3 3m0-3h6a1.5 1.5 0 110 3H12" />
          </svg>
          Giữ chuột và kéo để khám phá không gian
        </div>
      </div>
    </div>
  )
}

export default VirtualTour360