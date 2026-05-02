# Azure Resort & Spa - React Native CLI

Azure Resort & Spa PMS v2.0 mobil uygulaması. Misafir ve personel girişleri, oda hizmetleri, restoran rezervasyonu, spa & masaj, etkinlikler ve acil çağrı özelliklerini içerir.

## Özellikler

- **Misafir Girişi**: QR kod tarama veya manuel oda kodu ile giriş
- **Personel Girişi**: PIN kodu ile departman paneline erişim
- **Oda Hizmetleri**: Temizlik, oda servisi, çamaşır talepleri
- **Restoran Rezervasyon**: Masa rezervasyonu ve menü görüntüleme
- **Spa & Masaj**: Spa paketleri ve rezervasyon
- **Etkinlikler**: Otel etkinlikleri takvimi
- **Otel Durumu**: Doluluk oranı ve oda istatistikleri
- **Dilekçe & Şikayet**: Misafir geri bildirimleri
- **Acil Çağrı**: Hızlı acil durum bildirimi
- **Müşteri Hizmetleri**: 7/24 destek hattı

## Teknolojiler

- React Native CLI (0.85.2)
- TypeScript
- React Navigation (Native Stack)
- React Native Vector Icons

## Kurulum

```bash
git clone https://github.com/KULLANICI_ADI/AzureResortSpa.git
cd AzureResortSpa
npm install
cd ios && pod install && cd ..  # iOS için
```

## Çalıştırma

### Android
```bash
npx react-native run-android
```

### iOS
```bash
npx react-native run-ios
```

## Ekran Yapısı

- `WelcomeScreen`: Karşılama ve giriş seçenekleri
- `GuestLoginScreen`: QR kod tarama / manuel giriş
- `GuestDashboardScreen`: Misafir hizmet menüsü
- `StaffLoginScreen`: PIN kodu girişi
- `StaffDashboardScreen`: Personel kontrol paneli
- `RoomServicesScreen`: Oda hizmetleri talepleri
- `RestaurantScreen`: Restoran rezervasyon
- `EventsScreen`: Etkinlik listesi
- `SpaScreen`: Spa paketleri ve rezervasyon
- `HotelStatusScreen`: Otel durum istatistikleri
- `ComplaintsScreen`: Şikayet ve talep formu
- `EmergencyScreen`: Acil çağrı butonları
- `CustomerServiceScreen**: SSS ve destek hattı
