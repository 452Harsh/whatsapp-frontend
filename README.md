# WhatsApp Web Clone – Frontend

This is the **frontend** for the WhatsApp Web Clone, built with **Next.js** and **Tailwind CSS**.
It connects to a Node.js + Express + MongoDB backend hosted on Render.

---

## 🚀 Live Backend API

Backend URL:
[https://whatsapp-backend-ggjd.onrender.com](https://whatsapp-backend-ggjd.onrender.com)

> ⚠ **Note:** The backend is hosted on Render's free tier and will go inactive if there is **no activity for \~15 minutes**.
> The first request after inactivity may take **40–50 seconds** to respond (cold start).

---

## 📦 Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/frontend-repo.git
   cd frontend-repo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure API endpoint**

   * Open `lib/api.js` (or equivalent config file)
   * Set the `baseURL` to:

     ```javascript
     export default axios.create({
       baseURL: "https://whatsapp-backend-ggjd.onrender.com/api",
     });
     ```

4. **Run in development**

   ```bash
   npm run dev
   ```

5. **Build for production**

   ```bash
   npm run build
   npm start
   ```

---

## 📁 Folder Structure

```
frontend/
│── app/                # Next.js App Router pages
│── components/         # Reusable UI components
│── context/            # Auth context provider
│── lib/                # API and socket configs
│── public/             # Static assets
│── styles/             # Tailwind styles
```

---

## 🛠 Tech Stack

* **Frontend:** Next.js 14, Tailwind CSS
* **State Management:** React Context API
* **Backend:** Node.js, Express, MongoDB (Render)
* **Real-time:** Socket.IO

