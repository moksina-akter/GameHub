# Gamehub - A Game Library

## Purpose

An engaging online library for discovering and supporting indie game developers. Browse games, read details, and install if you like them.

## Live URL

https://your-site.netlify.app

## Key Features

- Browse indie games with detailed pages
- Authentication via Email/Password and Google (Firebase)
- Protected game detail pages
- Newsletter subscription
- My Profile & Update Information
- Responsive design (mobile/tablet/desktop)
- Animations via Framer Motion

## Used Packages

- react, react-router-dom, firebase, framer-motion, swiper, tailwindcss, react-icons

## Setup

1. Clone repo
2. `npm install`
3. Create `.env.local` with Firebase keys:
   - VITE_FIREBASE_API_KEY=...
   - VITE_FIREBASE_AUTH_DOMAIN=...
   - ...
4. `npm run dev` (development)
5. `npm run build && npm run preview` (production build preview)

## Deployment

- Netlify ,Firebase Hosting.
- If deploying on Netlify, add `_redirects` file with `/* /index.html 200`.
- Add your hosted domain to Firebase Auth authorized domains.

## Notes

- Ensure at least 10 git commits with descriptive messages.
