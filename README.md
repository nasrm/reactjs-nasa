<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:030615,100:2B4BBF&height=230&section=header&text=APOD%20Explorer%20%F0%9F%94%AD&fontSize=70&fontColor=FFFFFF&fontAlignY=36&desc=NASA's%20Astronomy%20Picture%20of%20the%20Day%2C%20full%20screen&descSize=20&descAlignY=58&animation=twinkling" width="100%" alt="APOD Explorer banner" />

<a href="https://nasrm.github.io/reactjs-nasa/"><img src="https://readme-typing-svg.demolab.com?font=Inter&weight=700&size=22&duration=2600&pause=900&color=8FA8FF&center=true&vCenter=true&width=660&lines=A+new+picture+of+the+universe+every+day+%F0%9F%8C%8C;HD+image%2C+full+screen%2C+zero+clutter;One+click+for+the+story+behind+it+%F0%9F%9B%B0%EF%B8%8F" alt="Typing intro" /></a>

<p>
  <a href="https://nasrm.github.io/reactjs-nasa/"><img src="https://img.shields.io/badge/%F0%9F%9A%80%20Live%20demo-Launch-2B4BBF?style=for-the-badge&labelColor=030615" alt="Live demo" /></a>
</p>
<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/NASA-APOD%20API-E03C31?style=flat-square&logo=nasa&logoColor=white" alt="NASA APOD API" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <a href="https://github.com/nasrm/reactjs-nasa/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/nasrm/reactjs-nasa/deploy.yml?style=flat-square&logo=githubactions&logoColor=white&label=deploy" alt="Deploy status" /></a>
  <img src="https://img.shields.io/github/last-commit/nasrm/reactjs-nasa?style=flat-square&color=2B4BBF" alt="Last commit" />
</p>

</div>

## 🌌 About

**APOD Explorer** shows NASA's [Astronomy Picture of the Day](https://apod.nasa.gov/) as a full-screen, high-definition background. Tap the info button to slide in a panel with the date and the astronomer's explanation of what you're looking at.

## ✨ Features

| | Feature | How it works |
|:-:|---|---|
| 🛰️ | **Live NASA data** | Fetches today's entry from the [APOD API](https://api.nasa.gov/) |
| 🖼️ | **Full-screen HD** | Uses the HD image URL as an edge-to-edge background |
| 📖 | **Story panel** | A sidebar with the title, date and full explanation |
| 💾 | **Daily cache** | Today's response is saved in `localStorage`, so the API is called at most once a day |
| ⚙️ | **Loading state** | A spinning gear while the picture loads |

## 🛠️ Built with

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,vite,js,css,githubactions" alt="React, Vite, JavaScript, CSS, GitHub Actions" />
</p>

## 🚀 Getting started

1. Get a free API key at **[api.nasa.gov](https://api.nasa.gov/)** (or use `DEMO_KEY` to try it out).
2. Clone, add your key, and run:

```bash
git clone https://github.com/nasrm/reactjs-nasa.git
cd reactjs-nasa
echo "VITE_NASA_API_KEY=your_key_here" > .env
npm install
npm run dev
```

Then open **http://localhost:5173/reactjs-nasa/**.

> [!NOTE]
> The key ends up in the browser bundle (that's how client-side apps work), so use a free NASA key, never a secret one.

## ☁️ Deployment

Every push to `main` runs [a GitHub Actions workflow](.github/workflows/deploy.yml) that builds the app and publishes it to **GitHub Pages**. The build uses a `NASA_API_KEY` repository secret if you add one, and falls back to NASA's rate-limited `DEMO_KEY` otherwise.

## 📁 Project structure

```text
reactjs-nasa/
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── index.html
├── vite.config.js
└── src/
    ├── App.jsx                    # fetch, cache, loading state
    ├── index.css
    └── components/
        ├── Main.jsx               # full-screen image
        ├── Footer.jsx             # title + info button
        └── SideBar.jsx            # date + explanation
```

## 🙏 Credits

Images and explanations come from NASA's [Astronomy Picture of the Day](https://apod.nasa.gov/).

## 👤 Author

**Mostafa Nasr**

[![GitHub](https://img.shields.io/badge/GitHub-nasrm-181717?style=for-the-badge&logo=github)](https://github.com/nasrm)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mostafa%20Nasr-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mostafa-nasr)

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2B4BBF,100:030615&height=120&section=footer" width="100%" alt="" />

</div>
