![Rashmi's Portfolio](https://img.shields.io/badge/Rashmi's%20Portfolio%20-purple?style=for-the-badge)

An interactive portfolio that works like a computer. On a desktop, you open and drag windows to explore my work. On a phone, it becomes an Android-style home screen with widgets and an app drawer.

## 🔗 Live Demo

🌐 [Visit Portfolio](https://my-web-portfolio-one-peach.vercel.app/)

![Desktop with app icons, widgets and a taskbar](docs/screenshots/desktop.jpg)

<p align="center">
  <img src="docs/screenshots/phone-home.jpg" width="30%" alt="Phone home screen with widgets" />
  <img src="docs/screenshots/phone-apps.jpg" width="30%" alt="Phone app drawer" />
  <img src="docs/screenshots/phone-game.jpg" width="30%" alt="Memory Match game on a phone" />
</p>

---

## ✨ Features

- 🪟 **Desktop:** windows you can drag, minimize and maximize, plus a taskbar and a choice of wallpapers
- 📱 **Phone and tablet:** home screen widgets, a swipe-up app drawer with search, full-screen apps, and support for the phone's Back button
- 💼 **About my work:** projects, experience, skills, education, blog and resume download
- 🎮 **Games:** Snake, Memory Match (with my tech stack on the cards), 2048 and Tic-Tac-Toe
- 🔍 **Web search** through [SerpAPI](https://serpapi.com/)
- 🎧 **Music search** through the Deezer API on RapidAPI
- 🌦️ **Live weather** from [OpenWeather](https://openweathermap.org/), for Mumbai or the visitor's own location
- 🧮 **Calculator and calendar**
- 📩 **Likes, comments and messages** saved in MongoDB, with email notifications for comments and messages through [Resend](https://resend.com/)
- 🛡️ **Protected forms:** the server checks all input and limits how often each visitor can send

---

## 🧑‍💻 Built With

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB Atlas
- **Games:** plain HTML, CSS and JavaScript
- **Hosting:** Vercel (frontend) and Render (backend)

---

## 🚀 Run It Locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/5Rashmi/my-web-portfolio.git
cd my-web-portfolio
npm install
```

Create a `.env` file in the project folder:

```bash
# Frontend
VITE_BASE_URL=http://localhost:8080
VITE_WEATHER_API_KEY=your-openweather-key
VITE_X_RAPID_API_KEY=your-rapidapi-key

# Backend
MONGO_URI=your-mongodb-connection-string
SERP_API_KEY=your-serpapi-key
RESEND_API_KEY=your-resend-key
NOTIFY_EMAIL=where-notifications-go
```

Never commit this file. Variables that start with `VITE_` end up in the website's code, where visitors can see them, so don't use that prefix for private keys.

Start the backend, which runs on port 8080:

```bash
npm run build:server
npm start
```

In a second terminal, start the frontend and open http://localhost:5173:

```bash
npm run dev
```

---

## 📁 Project Structure

```
public/games/           Snake, Memory Match and 2048
server/                 Express API and MongoDB models
src/components/mobile/  Phone and tablet home screen
src/components/widgets/ Desktop widgets
src/datas/              Projects, experience, skills, games and other content
src/ui/Window/          App windows
```

To add a game, put it in `public/games/<name>/`, or link to one that's already online, then add it to `src/datas/games.data.ts`.

---

## 📄 License

[MIT](LICENSE)

### ![Thanks for visiting my Repository! Contributions and feedback are welcome.](https://img.shields.io/badge/Thanks%20for%20visiting%20my%20Repository!%20Contributions%20and%20feedback%20are%20welcome.-red?style=for-the-badge)
