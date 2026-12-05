# This folder is NOT yet a complete, runnable website

Do not replace your existing project folder with it. `npm run build` will fail here because these were never supplied:

- src/components/: Header, Hero, About, Services, WhyChoose, Gallery, Reviews, Booking, Contact, Footer, WhatsAppFab (.jsx)
- src/data/site.js
- your existing photos in src/assets/images/
- public/ (favicon.png, apple-touch-icon.png, og-image.jpg)

## To combine with your project
1. Copy your existing project folder and work on the copy (or a new git branch).
2. Copy into it: src/App.jsx, the new files in src/components/, src/data/newServices.js and src/assets/images/.
   Do not overwrite a file of the same name without comparing it first.
3. Run npm.cmd run build, then npm.cmd run dev. Review before deploying.

## Still not done
New service cards and booking form options.
The "Central Certificate" image is deliberately not included.
Missing: Trading Licence, fourth certificate.
