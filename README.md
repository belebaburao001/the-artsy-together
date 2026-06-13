# The Artsy Together

A premium, modern landing page concept for a creative workshop brand.

## Overview

The Artsy Together landing page provides a professional online presence for an Instagram-based creative workshop brand. This responsive single-page website helps visitors:
* **Understand the brand philosophy**: Discover a welcoming, creative community built for connection, slow living, and artistic expression.
* **Explore upcoming workshops**: Browse a curated showcase of upcoming events, featuring both highlighted and standard workshops.
* **View past experiences**: Peek inside past events through a visual, editorial gallery representing shared memories.
* **Register through an online form**: Easily sign up for workshops and select specific dates and options.

---

## Features

* **Premium Editorial Design**: An elegant design aesthetic tailored around Playfair Display & Inter typography, with a warm neutral color palette suited for lifestyle and creative brands.
* **Workshop Showcase**: Beautifully structured grid systems and banners containing dates, details, pricing, and specific booking call-to-actions.
* **Interactive Registration**: Dynamically scrolls to the registration section and pre-selects the corresponding workshop when clicking a workshop's booking action.
* **Formspree Integration**: Submits the form data asynchronously via AJAX using the Fetch API, keeping users on the landing page rather than redirecting.
* **Email Notifications**: Formspree delivers structured submissions directly to the brand's email box, highlighting client name, email, phone, selection, and message.
* **Smooth Micro-Animations**: Interactive button hovers, pulsing dot status indicators, image zoom cards, and smooth scroll reveal transitions.
* **Mobile Responsive Layout**: Tailored layouts using media queries to provide a seamless visual storytelling experience across mobile, tablet, and desktop viewports.

---

## Tech Stack

* **HTML5**: Semantic elements, SEO-optimized meta description headers, accessibility attributes.
* **CSS3**: Vanilla stylesheet containing full layout styling, custom properties (CSS variables), typography hierarchy, grids, and animations.
* **Vanilla JavaScript**: Interactivity, floating header scroll hooks, mobile navigation menu toggle, intersection observers for scroll animations, and ajax submission handlers.
* **Formspree**: Secure form endpoint for backend-free contact processing.

---

## Project Structure

```text
/
├── assets/
│   ├── blooming_mirror.png
│   ├── founders_portrait.png
│   ├── gallery_one.png
│   ├── gallery_two.png
│   ├── hero_workshop.png
│   └── workshop_experience.png
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```

---

## Setup

To view and run this project locally:

1. **Clone the repository**:
   ```bash
   git clone <your-repository-url>
   ```
2. **Open index.html**:
   Double click the `index.html` file in your directory to open it in any web browser.
3. **Run locally**:
   For the best experience (including relative path image loading and fetch capabilities), serve the project using a local server extension (e.g., Live Server in VS Code) or by running:
   ```bash
   # If you have python installed
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

---

## Form Setup

The registration form submits data asynchronously to Formspree. 

To connect this form to your own email:
1. Register for an account at [Formspree](https://formspree.io/).
2. Create a new form project and copy the unique endpoint ID.
3. Open `index.html` and locate the form tag around line 328:
   ```html
   <form class="register-form" id="register-form" action="https://formspree.io/f/mjgdpjnp" method="POST">
   ```
4. Replace `mjgdpjnp` with your new Formspree form ID in the `action` attribute.
5. Save the file and deploy. No changes to `script.js` are necessary, as it dynamically extracts the action URL from the form node.

---

## Credits

Designed and developed by **Devsign**.
