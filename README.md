
# KIU Web

KIU Web is the official website for Kutaisi International University, built with Next.js, React, and TypeScript. It provides information about the university, its programs, news, admissions, campus life, and more. The site supports internationalization and features a modern, responsive design.

## Features

- Multi-language support (English, Georgian)
- News section
- Detailed program pages (Bachelors, Masters, Doctoral, Single-cycle)
- Admission information
- Campus and student life
- FAQ and chatbot widget
- Modern UI with Tailwind CSS

## RUN LOCALLY

### Prerequisites
- Node.js

### Installation
1. Clone the repository:
	```bash
	git clone https://github.com/NikaPankvelashvili/kiu_web.git
	cd kiu_web
	```
2. Install dependencies:
	```bash
	npm install
	```

### Running the Development Server
Start the local server:
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production
```bash
npm run build
npm start
```

## Project Structure

- `src/app/[locale]/` – Main app pages, organized by locale
- `src/components/` – Reusable UI components
- `src/data/` – Static data (programs, vacancies, etc.)
- `src/hooks/` – Custom React hooks
- `src/locales/` – Internationalization logic
- `public/` – Static assets and images

## Technologies Used

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
