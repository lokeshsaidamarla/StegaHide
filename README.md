# 🔐 Image Steganography

> Hide secret messages inside images — invisible to the naked eye.

A web application built with **React + Node.js** that lets you encode any text message into the pixels of an image using **LSB (Least Significant Bit) steganography**, and decode it back — all processed entirely in your browser.

---

## 📸 Screenshots

**Hide a message**

<!-- Drag your screenshot into GitHub editor to get the URL, then replace below -->
<img src="https://github.com/user-attachments/assets/a8d57fc6-8a71-4060-9c10-d7eab4caa636" width="700" alt="Hide Message" />

**Decode a message**

<img src="https://github.com/user-attachments/assets/245c0ff0-cff4-410f-baba-ce976b978379" width="700" alt="Hide Message" />


---

## ✨ Features

- 🔒 **Encode messages** — hide any text inside an image using LSB steganography
- 🔍 **Decode messages** — reveal hidden text from any encoded image instantly
- 📥 **Download** — get the encoded image, visually identical to the original
- 📋 **Copy to clipboard** — one-click copy of decoded messages
- 📱 **Fully responsive** — works seamlessly on mobile and desktop
- 🛡️ **100% private** — everything runs in your browser, nothing reaches any server

---

## 🧠 How It Works

LSB steganography hides data by replacing the **least significant bit** of each pixel's color channel (R, G, B) with bits from your message. Since the last bit contributes almost nothing to the visual color, the image looks completely identical — but your message is secretly encoded inside.

```
Original pixel:  R = 1100101[0]   G = 0011011[0]   B = 1110001[1]
                              ↓               ↓               ↓
Message bits:               [1]             [1]             [0]
                              ↓               ↓               ↓
Encoded pixel:   R = 1100101[1]   G = 0011011[1]   B = 1110001[0]
```

The image looks the same. The secret is invisible. ✓

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/lokeshsaidamarla/Image-steganography.git
cd Image-steganography
```

### 2. Install dependencies

**Backend:**
```bash
cd backend-server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 3. Run the project

Open **two terminals**:

```bash
# Terminal 1 — Backend
cd backend-server
npm start

# Terminal 2 — Frontend
cd client
npm run dev
```

> [!NOTE]
> Backend runs on `http://localhost:3000` · Frontend runs on `http://localhost:5173`

---

## 📖 Usage

### Hide a message
1. Open the **Hide message** tab
2. Upload any PNG, JPG, or WEBP image
3. Type your secret message
4. Click **Hide Message**
5. Download the encoded image — looks identical to the original!

### Decode a message
1. Open the **Decode message** tab
2. Upload the encoded image
3. Click **Decode Message**
4. Your hidden message is revealed instantly

---

## 🗂️ Project Structure

```
Image-steganography/
├── backend-server/          # Node.js + Express API
│   ├── index.js
│   └── package.json
├── client/                  # React frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── components/
│   │       ├── SubmitImage.jsx
│   │       ├── DecodeMessage.jsx
│   │       ├── DownloadImage.jsx
│   │       └── Spinner.jsx
│   └── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Routing | React Router v6 |
| Icons | Lucide React |
| Steganography | LSB pixel encoding |

---

## 🔗 Demo

> 

---

## 📄 License

MIT — free to use, modify and distribute.

---

<p align="center">Made with ☕ by <a href="https://github.com/lokeshsaidamarla">lokeshsaidamarla</a></p>
