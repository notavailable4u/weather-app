# Weather App (React + Open-Meteo API)
[![Last Commit](https://img.shields.io/github/last-commit/notavailable4u/weather-app)](https://github.com/notavailable4u/weather-app/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/notavailable4u/weather-app)](https://github.com/notavailable4u/weather-app)
[![Tech](https://img.shields.io/badge/React-19-blue)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7-purple)](https://vite.dev)
[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://notavailable4u.github.io/weather-app/)

Installable Progressive Web App (PWA) Production-style weather application built with React 19 and Vite. Users can search any location and view current conditions, hourly trends, and 7-day forecasts with unit switching and responsive layouts.

<div align="center">
  <img width="600" alt="Weather App Search and Results" src="src/assets/screenshots/search-result.gif" />
</div>

Live challenge brief: [Frontend Mentor - Weather App](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49)

## Why This Project

I built this project to strengthen practical frontend skills in:

- API-driven UI architecture
- State modeling for multi-view weather data (current, hourly, daily)
- Responsive, accessible component design
- Refactoring for readability and maintainability
- Automated component, integration, and data-transformation testing

### Source

This project was developed from one of the [Frontend Mentor Challenge Projects](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49).

[Frontend Mentor](https://www.frontendmentor.io) has been an invaluable resource for me; especially for their professional format Challenge Projects in which you are given the finished product requirements, a Figma design file, and the decision making process is up to you.

## Key Features

- Location-based weather search
- Current weather conditions:
  - Temperature
  - Weather icon
  - Location metadata
- Additional metrics:
  - Feels like
  - Humidity
  - Wind speed
  - Precipitation
- 7-day forecast with daily high/low values
- Hourly forecast with selectable day view
- Unit switching:
  - Celsius / Fahrenheit
  - km/h / mph
  - millimeters
- Responsive layouts across desktop, tablet, and mobile
- Hover and focus states for interactive controls
- Installable Progressive Web App (PWA):
  - Add to home screen / install as a standalone desktop or mobile app
  - App shell loads offline
  - Previously searched locations show their last forecast when offline

## Tech Stack

- [React v19.1.1](https://react.dev)
- [Vite v7.1.7](https://vite.dev)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) (Workbox service worker + web app manifest)
- [@vite-pwa/assets-generator](https://vite-pwa-org.netlify.app/assets-generator/) (PWA icon generation)
- [Vitest](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Open-Meteo API](https://open-meteo.com/)

### Requirements
Node.js 20.19+ or 22.12+ (required for Vite 7)

## Getting Started

```bash
git clone https://github.com/notavailable4u/weather-app
cd weather-app
npm install
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

## Scripts

- `npm run dev` - start development server
- `npm run build` - build production bundle
- `npm run preview` - preview production build locally
- `npm run lint` - run ESLint
- `npm test` - run the Vitest test suite in watch mode
- `npm run generate-pwa-assets` - regenerate the PWA icons and favicon in `public/` from `public/icon.svg`

> The service worker is only generated for production builds. To test install and offline behavior, run `npm run build` then `npm run preview` and open `http://localhost:4173/weather-app/`.

## Architecture Overview

The application uses a two-step data flow:
1. Geocoding API → converts location name to coordinates
2. Forecast API → retrieves weather data using latitude/longitude

State is organized by forecast scope (current, hourly, daily) to support multi-view rendering and unit switching.

### Offline support (PWA)

`vite-plugin-pwa` generates the web app manifest and a Workbox service worker at build time (configured in `vite.config.js`):
- **App shell** (HTML, JS, CSS, icons, fonts) is precached, so the app opens without a connection.
- **Open-Meteo requests** (geocoding + forecast) use a network-first strategy with a 5-second timeout and a 24-hour cache, so a repeated search falls back to the last saved result when offline.
- **Google Fonts** are cached at runtime after first load.
- The service worker auto-updates: a new deployment takes effect on the next page load.

## Engineering Notes

- Implemented a two-step location flow (geocoding -> forecast query) for city-name search.
- Refactored component logic to improve separation of concerns and readability.
- Reworked conditional icon mapping for cleaner rendering logic.
- Prioritized reusable component patterns for forecast and metric display.
- Converted the app to a PWA without touching component code: caching rules live entirely in the build config, and icons are generated from a single SVG source. (12/2026)

## Validation

- Manual validation completed for core flows (search, units toggle, day selection, responsive behavior).
- PWA offline behavior manually verified in Chrome against the production build (service worker active, app loads and repeated searches return cached data while offline).
- Automated Vitest and React Testing Library coverage includes the search form and flow, current-date rendering, weather response mapping, and weather-query handling.

## Planned Improvements

- Migrate to TypeScript
- Expand error/empty states and UX polish

## AI Usage Disclosure

AI tools (GitHub Copilot, Codex, ChatGPT, Claude Code) were used for code review, refactoring guidance, implementation support, and documentation. Final architectural and code decisions were made by me.

Detailed examples of how AI was used in specific components are documented here:  
👉 [AI Usage Notes](/docs/AI-USAGE.md)

## Screenshots

**Home - Desktop**

![Screenshot of Home Page - Desktop View](src/assets/screenshots/home-Macbook-Air-3125x984.png)

**Home - Tablet**

![Screenshot of Home Page - Tablet View](src/assets/screenshots/home-iPad-Air-5-1562x1184.png)

**Home - Mobile (iPhone 14 Pro mockup)**

![Screenshot of Home Page - iPhone 14 Pro Mockup](src/assets/screenshots/home-iphone-14.png)

**Results - Desktop**

![Screenshot of Results Page - Desktop View](src/assets/screenshots/result-Macbook-Air.png)

**Results - Tablet**

![Screenshot of Results Page - Tablet View](src/assets/screenshots/result-iPad-Air-5-1562x1820.png)

**Search + Results Flow (GIF)**

![GIF of Search and Result - Desktop View](src/assets/screenshots/search-result.gif)

**Hourly Day Selection (GIF)**

![GIF of Hourly Forecast Day Selection - Desktop View](src/assets/screenshots/hourly-forecast-select-day.gif)


