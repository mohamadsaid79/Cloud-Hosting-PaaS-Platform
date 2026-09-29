# Cloud Hosting PaaS Platform

منصة صغيرة شبيهة بـ PaaS (Platform as a Service) تهدف إلى إدارة ونشر تطبيقات المستخدمين داخل حاويات Docker عبر لوحة تحكم مركزية، مع توجيه الطلبات عبر Nginx Reverse Proxy.

## فكرة المشروع

الفكرة الأساسية هي تزويد كل مستخدم أو عميل بمساحة لتشغيل تطبيقه الخاص، مع إمكانية:

- إنشاء تطبيق جديد
- ربطه بموقع أو subdomain
- تشغيله داخل حاوية منفصلة
- مراقبة حالته
- إدارة الخدمات من لوحة مركزية

## هيكل المشروع

```bash
/var/www/minipaas/
│
├── docker-compose.yml
├── .env
├── README.md
├── proxy/
│   ├── Dockerfile
│   └── nginx.conf
├── control-plane/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       └── server.js
└── user-apps/
    └── README.md
```

## شرح الملفات

### 1) docker-compose.yml

ملف التشغيل الرئيسي للمشروع. يحدد الخدمات التي ستعمل معًا، مثل:

- `proxy` → Nginx
- `control-plane` → Node.js API

### 2) .env

يحتوي على المتغيرات البيئية مثل:

- رقم المنفذ الخاص بالخادم
- رقم منفذ البروكسي
- اسم التطبيق
- رابط الخادم الرئيسي

### 3) proxy/

مجلد إعدادات الـ Reverse Proxy:

- `Dockerfile` → لبناء صورة Nginx
- `nginx.conf` → لتوجيه حركة المرور إلى الـ control plane

### 4) control-plane/

هذا هو قلب النظام:

- `Dockerfile` → لبناء صورة خادم التحكم
- `package.json` → تعريف المشروع وتبعياته
- `src/server.js` → الخادم الرئيسي الذي يستقبل الطلبات والـ API

### 5) user-apps/

مكان مخصص لتخزين تطبيقات المستخدمين أو المشاريع المخصصة لكل عميل.

## التشغيل

### 1) سحب المشروع من GitHub

```bash
git clone https://github.com/mohamadsaid79/Cloud-Hosting-PaaS-Platform.git
cd Cloud-Hosting-PaaS-Platform
```

### 2) تشغيل المشروع

```bash
docker compose up --build
```

### 3) التحقق من الحالة

```bash
docker compose ps
```

### 4) إيقاف المشروع

```bash
docker compose down
```

## الوصول

بعد التشغيل:

- التطبيق الرئيسي قد يكون متاح على المنفذ 80 عبر Nginx
- الخادم الداخلي للـ control-plane يكون على المنفذ 3000

## ملاحظات

هذا المشروع هو إصدار مبسط وقابل للتوسع، ويمكن تطويره لاحقًا بإضافة:

- قاعدة بيانات MySQL/PostgreSQL
- نظام تسجيل دخول للمستخدمين
- إدارة النشر الديناميكي لكل تطبيق
- مراقبة الأداء والتسجيلات
- دعم domains/subdomains
- ميزات billing و plans

## الروابط

- GitHub: https://github.com/mohamadsaid79/Cloud-Hosting-PaaS-Platform

## الترخيص

هذا المشروع مخصص للتعلم والتطوير الشخصي.
