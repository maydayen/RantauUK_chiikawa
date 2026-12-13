<div align="center">
  <h1>
    Rantau UK
    <img src="public/mark.svg" alt="Rantau UK hibiscus flower icon" width="32" height="32" align="absmiddle" />
  </h1>
  <p><strong>Malaysian Diaspora Network UK (WEB '26 Hackathon)</strong></p>
</div>

| Resource | Link |
| --- | --- |
| **Deployed Website** |[Explore our website](https://rantau-uk-iota.vercel.app/) |
| **Android APK** | [Download app-debug.apk](https://github.com/maydayen/RantauUK_chiikawa/raw/main/app-debug.apk) |

> **Demo content — fictional organisation**
> Built for the **WEB '26 Hackathon**. Rantau UK (*Rangkaian Anak Rantau Malaysia UK*), its people, history, figures, venues (including *Riverside Fields*), and contact details are fictional and presented for demonstration only.

A frontend-only **Vue 3 + Vite** multi-page web application (also packaged for **Android** via **Capacitor**) representing **Rantau UK** — a volunteer-run network connecting Malaysians across the UK, linking 42 affiliated associations across 7 regional chapters.

---

## Pages & Features

- **About / Home** (`/`, `/about/`): Envelope-unfolding intro, key facts (`1998`, `42` associations, `7` chapters, `5,800+` members, `100%` volunteer-run), and regional chapters.
- **History** (`/history/`): *"Our Story, Frame by Frame"* horizontal film reel covering 8 milestones from 1998 to 2026, with static batik *corak* corner sprays (`HistoryBatik.vue`).
- **Our Mission** (`/mission/`):
  - Animated vector heritage hero (`HeroLandscape.vue`) with Vision & Mission statement.
  - Scroll-triggered **Four Commitments** journey (`01 Connect`, `02 Support`, `03 Celebrate`, `04 Give back`) with progressive curved SVG path and commemorative stamps.
  - **Three Words We Live By** (*Muhibbah*, *Gotong-royong*, *Hormat*) and **Voices from the Network** stories.
  - Two-part vintage invitation ticket CTA.
- **Committee** (`/committee/`): Archival **2025–2027** commemorative stamp sheet featuring 8 flippable Malaysian heritage stamps paired with elected unpaid committee members.
- **Festival 2027** (`/festival/`): Interactive deep-blue night-sky hero with click-triggered firework bursts, Day / Pasar Malam venue toggle, tabbed postcard folder, UK-time programme schedule, and linocut **Festival tickets** reservation modal.
- **Join Us** (`/join/`): Vintage perforated pass tickets (*Become a member*, *Volunteer*, *Affiliate your association*, *Partner with us*) opening interactive demo modals.

---

## Tech Stack

- **Framework**: Vue 3 (`^3.5.0`) + Vue Router (`^4.6.5`)
- **Build Tool**: Vite (`^7.3.0`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS (`Georgia, serif` headings & `Arial, sans-serif` body/UI)
- **Mobile Packaging**: Capacitor Android (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`)

---

## Project Structure

```text
.
├── .github/workflows/android-apk.yml   # GitHub Actions CI workflow to build debug APK
├── android/                            # Capacitor native Android project
├── app-debug.apk                       # Prebuilt Android debug APK
├── public/                             # Static WebP/SVG assets (stamps, committee, hero, voices)
├── src/
│   ├── pages/
│   │   ├── Home.vue                    # About / Home landing page
│   │   ├── About.vue                   # About page
│   │   ├── History.vue                 # 1998–2026 film-reel timeline
│   │   ├── Mission.vue                 # Vision, commitments journey, values & voices
│   │   ├── Committee.vue               # Flippable 2025–2027 committee stamp sheet
│   │   ├── Festival.vue                # Festival Rantau 2027 & linocut tickets
│   │   └── Join.vue                    # Vintage ticket passes for getting involved
│   ├── App.vue                         # Shared navbar, footer & interactive demo modals
│   ├── HeroLandscape.vue               # Animated Mission hero layers
│   ├── HistoryBatik.vue                # Static batik floral corak SVG
│   └── style.css                       # Global theme tokens & shared layout styles
├── capacitor.config.json               # Capacitor configuration (uk.rantau.app)
├── contents.json                       # Single source of truth for all page content
├── package.json
└── vite.config.js                      # Multi-page Vite build configuration
```

---

## Run Locally

Requires **Node.js 24+** (for Capacitor CLI) or **Node.js 22+** for web development.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

This outputs the production bundle to `dist/` and serves it at `http://localhost:4173`.

---

## Building the Android APK

A prebuilt debug APK is available for direct download at [`app-debug.apk`](https://github.com/maydayen/RantauUK_chiikawa/raw/main/app-debug.apk) (sideload on Android with **Install unknown apps** enabled).

### Option 1: GitHub Actions (Cloud Build)
1. Push your changes to `main` or `master` (or trigger **Actions → Build Android APK → Run workflow** manually on GitHub).
2. Download the **`rantau-uk-debug-apk`** artifact from the completed workflow run and extract `app-debug.apk`.

### Option 2: Local Build (Requires Android Studio / JDK 21)
```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```
The debug APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

---

## Demo & Privacy Notice

- All content is driven by `contents.json`.
- All dates and festival times use UK time (`Europe/London`).
- All forms, ticket reservations, volunteer signups, and stall applications are frontend-only simulations — no personal data is collected, transmitted, or stored.
- Social media links use `#` placeholders for the hackathon demo.
