# Portfolio Website Template

Template website portofolio modern yang simple, clean, dan responsive dengan layout 2 kolom.

## ✨ Fitur

- **Layout 2 Kolom**: Kolom kiri untuk biodata, kolom kanan untuk konten tabs
- **Responsive Design**: Optimal untuk desktop, tablet, dan mobile
- **Tab Navigation**: Skills, Work, dan Certificates
- **Masonry Gallery**: Galeri work dengan layout masonry yang dinamis
- **Skill Bars**: Progress bar animasi untuk menampilkan skill level
- **Modern UI**: Design clean dengan gradient dan animasi smooth
- **Interactive Elements**: Hover effects dan smooth transitions
- **Font Awesome Icons**: Icon set lengkap untuk UI yang menarik

## 🚀 Demo

Buka `index.html` di browser untuk melihat template.

## 📁 Struktur File

```
├── index.html              # File HTML utama
├── assets/
│   ├── css/
│   │   └── style.css       # Stylesheet utama
│   ├── js/
│   │   └── script.js       # JavaScript functionality
│   └── images/
│       └── profile.jpg     # Foto profile (opsional)
└── README.md               # Dokumentasi
```

## 🎨 Kustomisasi

### 1. Informasi Personal

Edit bagian berikut di `index.html`:

```html
<!-- Ganti informasi personal -->
<h1 class="name">Nama Anda</h1>
<p class="title">Profesi Anda</p>
<p class="location">Lokasi Anda</p>

<!-- Ganti bio -->
<div class="bio-section">
    <p>Deskripsi singkat tentang Anda...</p>
</div>

<!-- Ganti kontak -->
<div class="contact-item">
    <i class="fas fa-envelope"></i>
    <span>email@anda.com</span>
</div>
```

### 2. Skills

Tambah atau edit skill di section skills:

```html
<div class="skill-item">
    <div class="skill-icon">
        <i class="fab fa-html5"></i>
    </div>
    <div class="skill-info">
        <h4>HTML5</h4>
        <div class="skill-bar">
            <div class="skill-progress" data-width="95"></div>
        </div>
        <span class="skill-percentage">95%</span>
    </div>
</div>
```

### 3. Portfolio Work

Tambah project di section work:

```html
<div class="work-item" data-category="web">
    <div class="work-image">
        <img src="path/to/image.jpg" alt="Project Name">
        <div class="work-overlay">
            <h4>Nama Project</h4>
            <p>Deskripsi project...</p>
            <div class="work-links">
                <a href="#" class="work-link"><i class="fas fa-external-link-alt"></i></a>
                <a href="#" class="work-link"><i class="fab fa-github"></i></a>
            </div>
        </div>
    </div>
</div>
```

### 4. Certificates

Tambah sertifikat di section certificates:

```html
<div class="certificate-item">
    <div class="certificate-icon">
        <i class="fas fa-award"></i>
    </div>
    <div class="certificate-info">
        <h4>Nama Sertifikat</h4>
        <p class="certificate-issuer">Penerbit</p>
        <p class="certificate-date">Tahun</p>
        <a href="#" class="certificate-link">View Certificate</a>
    </div>
</div>
```

### 5. Warna dan Styling

Edit variabel warna di `style.css`:

```css
/* Ganti gradient utama */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Ganti warna sidebar */
background: linear-gradient(180deg, #2c3e50 0%, #34495e 100%);

/* Ganti warna accent */
color: #667eea;
```

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px  
- **Mobile**: < 768px

## 🛠️ Teknologi

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Animations
- **JavaScript**: ES6+, DOM manipulation
- **Font Awesome**: Icon library
- **Google Fonts**: Inter font family

## 📝 Customization Tips

1. **Foto Profile**: Ganti `assets/images/profile.jpg` dengan foto Anda
2. **Favicon**: Tambahkan favicon di `<head>` section
3. **Meta Tags**: Update meta description dan keywords untuk SEO
4. **Social Links**: Update href pada social media links
5. **CV Download**: Update link download CV

## 🎯 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 📄 License

Template ini bebas digunakan untuk project personal maupun komersial.

## 🤝 Contributing

Silakan buat issue atau pull request untuk improvement.

## 📞 Support

Jika ada pertanyaan atau butuh bantuan kustomisasi, silakan buat issue di repository ini.

---

**Happy Coding! 🚀**