Spring Boot backend with JWT authentication.
Default admin: username=admin password=admin123 (created at startup).
Endpoints:
- POST /api/auth/login {username, password} -> {token, username, role}
- /api/products, /api/categories, /api/raws, /api/produce (protected)
- /api/reports/summary, /api/reports/export/csv

Build: mvn clean package
Run: mvn spring-boot:run
