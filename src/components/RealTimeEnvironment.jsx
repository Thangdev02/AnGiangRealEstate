import { useState, useEffect } from 'react';
import SunCalc from 'suncalc';

const RealTimeEnvironment = ({ children,manualHour }) => {
  const [filters, setFilters] = useState({});

  // Tọa độ Rạch Giá, Kiên Giang
  const LAT = 9.9622;
  const LNG = 105.1014;

  useEffect(() => {
    const updateLighting = () => {
      const now = new Date();
      if (manualHour !== undefined) now.setHours(manualHour);
      // Lấy các mốc thời gian mặt trời (mọc, lặn, đứng bóng...)
      const times = SunCalc.getTimes(now, LAT, LNG);
      const sunPos = SunCalc.getPosition(now, LAT, LNG);
      
      const altitude = sunPos.altitude * (180 / Math.PI); // Độ cao mặt trời
      
      let brightness = 1;
      let sepia = 0;
      let hue = 0;
      let contrast = 1;

      // Logic mô phỏng ánh sáng
      if (altitude > 0) {
        // Ban ngày
        brightness = 1 + (altitude / 90) * 0.2; 
        contrast = 1 + (altitude / 90) * 0.1;
        
        if (altitude < 15) { 
          // Bình minh hoặc Hoàng hôn (Ánh sáng vàng cam)
          sepia = 0.6;
          hue = -20;
          brightness *= 0.8;
        }
      } else {
        // Ban đêm (Ánh sáng xanh lạnh, tối)
        brightness = 0.5;
        sepia = 0.2;
        hue = 180; // Chuyển tông xanh dương
        contrast = 0.9;
      }

      setFilters({
        filter: `brightness(${brightness}) sepia(${sepia}) hue-rotate(${hue}deg) contrast(${contrast})`,
        transition: 'filter 3s ease-in-out' // Chuyển cảnh mượt mà
      });
    };

    updateLighting();
    const interval = setInterval(updateLighting, 60000); // Cập nhật mỗi phút
    return () => clearInterval(interval);
  }, [manualHour]);

  return (
    <div style={filters} className="relative w-full h-full">
      {children}
    </div>
  );
};

export default RealTimeEnvironment;