
# 🏥 Qure – QR-Based Medical Record Access and Accident Alert System

## 📌 Project Description

**Qure** is a web-based healthcare system that allows patients to store their medical information digitally and access it through a unique QR code. Doctors can scan the QR code to view medical records based on their verification status.

The system also detects possible accidents using smartphone motion sensors and automatically sends an emergency alert, including the patient's location, to their registered emergency contacts.

## 💻 Programming Languages Used

- **JavaScript** – Main programming language for frontend and backend development.
- **HTML5** – Used to structure the web application.
- **CSS3** – Used for styling and designing the user interface.

## ⚙️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Styling | Tailwind CSS |
| Authentication | JWT, bcryptjs |
| QR Code | qrcode.react, jsQR |
| Accident Detection | DeviceMotion API |
| Location Tracking | Geolocation API |
| Doctor Verification | Tesseract.js (OCR), NMC Registry |
| Email Alerts | Nodemailer, SMTP |
| File Upload | Multer |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 🚀 Main Components & Features

### 1. Patient Dashboard
Allows patients to store and manage their personal details, blood group, allergies, diseases, medications, and medical reports.

### 2. QR Code Generation
Generates a unique QR code for each patient, allowing quick access to their medical profile.

### 3. Doctor Dashboard
Provides verified doctors with access to patients' medical information and scanned patient records.

### 4. Doctor Verification
Verifies doctors by scanning their medical licence images using OCR and checking their registration with the Nepal Medical Council (NMC).

### 5. Accident Detection
Uses smartphone motion sensors to detect possible accidents based on movement patterns.

### 6. Emergency Alert
Automatically sends an emergency email containing the patient's location to their registered emergency contacts when an accident is confirmed.

### 7. Access Control
Provides different levels of medical record access depending on the user's role and verification status. It also maintains a record of QR code scans.

## 🎯 Project Goal

To make critical medical information easily accessible during emergencies and help notify emergency contacts quickly through QR technology and automatic accident detection.

---

**Developed as part of the COMP206 Project – Computer Engineering, Kathmandu University.**

