# 🎯 PWA Builder Kontrol Listesi - MiniPlan

## ✅ Gerekli Dosyalar

### 1. Ana Dosyalar
- [x] `index.html` - Ana HTML dosyası
- [x] `manifest.json` - PWA manifest dosyası
- [x] `sw.js` - Service Worker
- [x] `styles.css` - CSS stilleri

### 2. İkonlar (PWA Builder için kritik!)
- [ ] `icons/icon-72x72.png` - Normal 72x72
- [ ] `icons/icon-72x72-maskable.png` - Maskable 72x72
- [ ] `icons/icon-96x96.png` - Normal 96x96
- [ ] `icons/icon-96x96-maskable.png` - Maskable 96x96
- [ ] `icons/icon-128x128.png` - Normal 128x128
- [ ] `icons/icon-128x128-maskable.png` - Maskable 128x128
- [ ] `icons/icon-144x144.png` - Normal 144x144
- [ ] `icons/icon-144x144-maskable.png` - Maskable 144x144
- [ ] `icons/icon-152x152.png` - Normal 152x152
- [ ] `icons/icon-152x152-maskable.png` - Maskable 152x152
- [ ] `icons/icon-192x192.png` - Normal 192x192
- [ ] `icons/icon-192x192-maskable.png` - Maskable 192x192
- [ ] `icons/icon-384x384.png` - Normal 384x384
- [ ] `icons/icon-384x384-maskable.png` - Maskable 384x384
- [ ] `icons/icon-512x512.png` - Normal 512x512
- [ ] `icons/icon-512x512-maskable.png` - Maskable 512x512

### 3. Favicon
- [ ] `favicon.ico` - 16x16, 32x32, 48x48
- [ ] `favicon.png` - 32x32

### 4. Screenshots (Opsiyonel ama önerilen)
- [ ] `screenshots/screenshot1.png` - 1280x720 (wide)
- [ ] `screenshots/screenshot2.png` - 390x844 (narrow)

## 🔧 PWA Builder Hatalarını Çözmek İçin

### Adım 1: İkonları Oluşturun
1. `fix-pwa-icons.html` dosyasını tarayıcıda açın
2. "Tüm PWA İkonlarını Oluştur" butonuna tıklayın
3. Her ikon için "İndir" butonuna tıklayın
4. İndirilen dosyaları `icons/` klasörüne kopyalayın

### Adım 2: Favicon Oluşturun
1. `create-icon.html` dosyasını tarayıcıda açın
2. Favicon oluşturun ve indirin
3. `favicon.ico` ve `favicon.png` dosyalarını ana dizine kopyalayın

### Adım 3: PWA Builder'da Test Edin
1. https://www.pwabuilder.com/ adresine gidin
2. Uygulamanızın URL'sini girin
3. Tüm hataların çözüldüğünü kontrol edin

## 📋 Manifest.json Kontrol Edilecekler

```json
{
  "name": "MiniPlan Premium",
  "short_name": "MiniPlan",
  "description": "Günlük hedeflerinizi planlayın, takip edin ve AI destekli motivasyon alın",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#2196F3",
  "theme_color": "#2196F3",
  "icons": [
    // Tüm ikon boyutları burada olmalı
  ]
}
```

## 🚨 Yaygın Hatalar ve Çözümleri

### Hata: "Missing icon sizes"
- **Çözüm**: Tüm gerekli ikon boyutlarını oluşturun

### Hata: "Invalid manifest"
- **Çözüm**: manifest.json dosyasını kontrol edin, JSON formatı doğru olmalı

### Hata: "Service worker not found"
- **Çözüm**: sw.js dosyasının ana dizinde olduğundan emin olun

### Hata: "HTTPS required"
- **Çözüm**: PWA Builder için HTTPS gerekli, localhost kullanın veya GitHub Pages'e yükleyin

## 📁 Dosya Yapısı

```
miniplan_new/
├── index.html
├── manifest.json
├── sw.js
├── styles.css
├── favicon.ico
├── favicon.png
├── icons/
│   ├── icon-72x72.png
│   ├── icon-72x72-maskable.png
│   ├── icon-96x96.png
│   ├── icon-96x96-maskable.png
│   ├── icon-128x128.png
│   ├── icon-128x128-maskable.png
│   ├── icon-144x144.png
│   ├── icon-144x144-maskable.png
│   ├── icon-152x152.png
│   ├── icon-152x152-maskable.png
│   ├── icon-192x192.png
│   ├── icon-192x192-maskable.png
│   ├── icon-384x384.png
│   ├── icon-384x384-maskable.png
│   ├── icon-512x512.png
│   └── icon-512x512-maskable.png
└── screenshots/
    ├── screenshot1.png
    └── screenshot2.png
```

## ✅ PWA Builder Başarı Kriterleri

- [ ] Manifest dosyası geçerli
- [ ] Service Worker kayıtlı
- [ ] Tüm gerekli ikonlar mevcut
- [ ] HTTPS üzerinden erişilebilir
- [ ] Responsive tasarım
- [ ] Offline çalışabilir
- [ ] Ana ekrana eklenebilir

Bu kontrol listesini takip ederek PWA Builder'da başarılı bir şekilde test edebilirsiniz! 