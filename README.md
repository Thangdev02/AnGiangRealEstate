# An Giang Real Estate Website

Website bất động sản cao cấp cho dự án An Giang Residence tại Rạch Giá, Kiên Giang.

## 🎨 Tính Năng

- ✅ Thiết kế hiện đại, responsive trên mọi thiết bị
- ✅ Animations mượt mà với Framer Motion
- ✅ Routing đa trang với React Router DOM
- ✅ Theme màu tối (dark mode) sang trọng
- ✅ Tối ưu SEO và performance
- ✅ Tailwind CSS 3.4.17 cho styling

## 📁 Cấu Trúc Dự Án

```
an-giang-real-estate/
├── public/
│   └── images/          # Thư mục chứa hình ảnh
├── src/
│   ├── components/      # Components tái sử dụng
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/          # Các trang chính
│   │   ├── Home.jsx    # Trang chủ
│   │   ├── About.jsx   # Giới thiệu dự án
│   │   ├── Gallery.jsx # Thư viện ảnh
│   │   └── Contact.jsx # Liên hệ
│   ├── styles/
│   │   └── index.css   # Global styles
│   ├── App.jsx         # Component chính
│   └── main.jsx        # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## 🚀 Cài Đặt và Chạy

### Yêu cầu
- Node.js >= 16.x
- npm hoặc yarn

### Các bước cài đặt

1. **Cài đặt dependencies:**
```bash
npm install
```

2. **Chạy development server:**
```bash
npm run dev
```

3. **Build production:**
```bash
npm run build
```

4. **Preview production build:**
```bash
npm run preview
```

## 🎯 Các Trang Chính

### 1. Trang Chủ (`/`)
- Hero section với animations
- Thống kê dự án
- Các tính năng nổi bật
- Call-to-action sections

### 2. Giới Thiệu (`/gioi-thieu`)
- Thông tin chi tiết dự án
- Timeline tiến độ xây dựng
- Điểm nổi bật của dự án
- Vị trí và tiện ích

### 3. Thư Viện Ảnh (`/thu-vien-anh`)
- Gallery với bộ lọc theo danh mục
- Lightbox xem ảnh full screen
- Smooth animations khi lọc
- Thống kê hình ảnh

### 4. Liên Hệ (`/lien-he`)
- Form đặt lịch tham quan
- Thông tin liên hệ
- Bản đồ vị trí
- FAQ section

## 🎨 Theme và Màu Sắc

Website sử dụng dark theme với các màu chính:

- **Background:** `#0a0a0a`, `#1a1a1a`, `#2a2a2a`
- **Primary:** Gradient trắng đến xám
- **Accent:** Các gradient tùy chỉnh

## 📱 Responsive Design

Website được tối ưu cho:
- 📱 Mobile (< 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 🔧 Technologies

- **React 18.3** - UI framework
- **Vite 5.1** - Build tool
- **React Router DOM 6** - Routing
- **Framer Motion 11** - Animations
- **Tailwind CSS 3.4.17** - Styling

## 🖼️ Thêm Hình Ảnh

Để thêm hình ảnh thực tế của dự án:

1. Đặt file ảnh vào thư mục `public/images/`
2. Cập nhật đường dẫn trong các component tương ứng
3. Thay thế các placeholder icon bằng ảnh thực

Ví dụ:
```jsx
// Trước
<div className="text-6xl">🏢</div>

// Sau
<img src="/images/building-exterior.jpg" alt="Mặt tiền dự án" />
```

## 📝 Cập Nhật Nội Dung

### Thay đổi thông tin dự án

1. Mở file `src/pages/About.jsx`
2. Tìm biến `projectInfo` và cập nhật thông tin
3. Cập nhật `highlights` và `timeline` theo nhu cầu

### Thêm/sửa hình ảnh gallery

1. Mở file `src/pages/Gallery.jsx`
2. Tìm mảng `images`
3. Thêm/sửa object với các trường: id, category, title, description

### Cập nhật thông tin liên hệ

1. Mở file `src/components/Footer.jsx`
2. Cập nhật địa chỉ, số điện thoại, email

## 🎯 Performance Tips

- Lazy load images với React.lazy()
- Optimize images (WebP format)
- Code splitting cho routes
- Minify và compress assets

## 📞 Hỗ Trợ

Nếu có bất kỳ câu hỏi nào, vui lòng liên hệ:
- Email: info@angiangrealestate.vn
- Phone: 0297 123 4567

## 📄 License

© 2026 An Giang Real Estate. All rights reserved.
