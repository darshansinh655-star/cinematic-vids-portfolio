# Cinematic Vids Portfolio

Build a single-page, responsive portfolio website for "Mayur", a cinematographer and video editor based in Vadodara, India. Brand name: "Cinematic Vids".



VIBE: Dark, cinematic, premium. Near-black background (#0A0A0A), warm off-white text, one accent color (amber/gold #E8B35A). Film-grain overlay, subtle letterbox bars, soft fade-in and parallax scroll animations. Typography: a bold condensed display font for headings (e.g. Bebas Neue) and Inter for body. Mobile-first.



NAVBAR: Sticky, minimal, smooth scroll links: Work, Services, Process, About, Contact. On the right add a small "Call" button that opens tel:+918780461102.



1. HERO: Full-screen with a looping muted video background placeholder. Headline: "Let's Create Something Cinematic Together." Subtext: "Cinematographer & Video Editor based in Vadodara. From shooting to cinematic edit, complete video solutions." Two buttons: "View My Work" (scrolls to Work) and "Hire Me" (scrolls to Contact).



2. WORK: Filterable grid (All / Reels / Ads / Short Films) of project cards in a mix of 16:9 and 9:16. Each card: thumbnail, title, category tag, hover overlay with play icon. Clicking opens a modal video player (YouTube/Instagram embed or uploaded video). Use 6 placeholder projects driven by a single data array so I can replace them easily. Below the grid add a button "Watch Behind-the-Scenes" linking to https://drive.google.com/drive/folders/1k2UfvXBESh9_HjINM_-kt0SLMzzdzvrc?usp=sharing (opens in a new tab).



3. SERVICES: 4 cards with icons: Cinematography & Video Shooting, Professional Editing, Cinematic Color Grading, Complete Video Production (Reels, Ads, Short Films).



4. PROCESS: Timeline with 4 steps: Understand Your Vision, Plan the Shoot, Capture Clean Footage, Deliver Polished Edits That Match Your Vibe.



5. GEAR & TOOLS: Clean row of badges: iPhone 14 Pro, DJI Microphone, Digitec Lighting, MacBook Pro, DaVinci Resolve, CapCut.



6. ABOUT: "Hi, I'm Mayur, a cinematographer and video editor from Vadodara. I shoot on iPhone 14 Pro with a DJI mic and Digitec lighting, and edit in DaVinci Resolve and CapCut." Include a portrait image placeholder.



7. CONTACT: Headline "Let's bring your vision to life." No contact form. Show three large, centered buttons:

- "Call Now": tel:+918780461102 (also show the number 8780461102 as text)

- "DM on Instagram": https://www.instagram.com/cinematic.vids?jplx=NnA5dnNqYWUxdThv (new tab)

- "Send an Email": mailto:cinematicvids01@gmail.com (also show the email as text with a copy-to-clipboard button)

On mobile, stack the buttons vertically at full width. Add a floating action button on all pages that expands to Call and Instagram DM options. Do not add a contact form or WhatsApp link anywhere.



FOOTER: "© Cinematic Vids | Vadodara, India" with an Instagram icon linking to https://www.instagram.com/cinematic.vids?jplx=NnA5dnNqYWUxdThv



TECH: React + Tailwind, lazy-load videos, good SEO (title: "Mayur | Cinematographer & Video Editor in Vadodara", meta description, Open Graph tags), fast on mobile, accessible contrast.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c923f057-c0e2-4f56-8785-e4be2590c4ec).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
