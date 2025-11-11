Stok Yönetim Sistemi — JAVA + REACT + POSTGRESQL + JWT + MUI + Raporlar
==========================================

İçerik:
- backend/ : Spring Boot 3 uygulaması (JWT auth, role-based)
- frontend/: React app (Material UI + Tailwind utility usage) with charts and export

Varsayılan admin:
- username: admin
- password: admin123

Nasıl çalıştırılır (örnek lokal):
1) PostgreSQL çalıştırın; DB oluşturun: stockdb (kullanıcı postgres / postgres şifre)
2) Backend:
   cd backend
   mvn clean package
   mvn spring-boot:run
3) Frontend:
   cd frontend
   npm install
   npm start
