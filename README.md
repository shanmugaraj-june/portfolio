# Shanmuga Raj — Portfolio

A premium personal portfolio website built with React + Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** — utility-first styling with custom design tokens
- **Framer Motion** — scroll-triggered animations and micro-interactions
- **React Icons** — icon library
- **DM Sans + Syne + JetBrains Mono** — custom font stack

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
cd shanmuga-portfolio
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Journey.jsx
│   │   ├── Resume.jsx
│   │   └── Contact.jsx
│   └── ui/
│       ├── SectionReveal.jsx
│       └── ScrollProgress.jsx
├── data/
│   └── portfolio.js       ← All editable content
├── hooks/
│   ├── useScrollProgress.js
│   ├── useInView.js
│   └── useTypingEffect.js
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

All content is centralized in `src/data/portfolio.js`:
- Personal info (name, bio, email, social links)
- Skills with levels
- Projects with descriptions and tech stacks
- Timeline/journey entries
- Stats

To change the color scheme, edit `tailwind.config.js` and update the `ember`, `obsidian`, and `chalk` color tokens.

## Contact Form Setup

The contact form is ready for integration. Choose one:

### EmailJS (recommended)
1. Create an account at [emailjs.com](https://www.emailjs.com)
2. Install: `npm install @emailjs/browser`
3. Replace the `handleSubmit` function in `Contact.jsx`:

```js
import emailjs from '@emailjs/browser'

const handleSubmit = async (e) => {
  e.preventDefault()
  setStatus('loading')
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      { from_name: form.name, reply_to: form.email, subject: form.subject, message: form.message },
      'YOUR_PUBLIC_KEY'
    )
    setStatus('success')
  } catch {
    setStatus('error')
  }
}
```

### Formspree
1. Create a form at [formspree.io](https://formspree.io)
2. Replace the fetch URL in `handleSubmit` with your Formspree endpoint

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**

No additional configuration needed.

### Netlify

1. `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

Or connect your GitHub repo for continuous deployment.

## Resume

Place your resume PDF at `public/resume.pdf` and the download button will work automatically.

---

Built with intention. Not generated with a template.

 