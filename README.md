# PrintForge

🌐 **Live Demo:** https://printforge-phi.vercel.app

📖 **Case Study:** https://guillaume-legros.vercel.app/en/projects/printforge

A responsive 3D printing platform built with **Next.js, TypeScript and Tailwind CSS** as a hands-on project to explore the Next.js App Router, dynamic routing and reusable component architecture.

The project is completed within its current scope, while leaving room for future improvements and additional features.

---

## Overview

PrintForge is a frontend learning project centered around a fictional platform for discovering and exploring 3D-printable models.

The project was developed to strengthen my understanding of **Next.js and TypeScript** after working primarily with React.

It focuses on building a structured multi-page application using modern Next.js concepts rather than a single-page React application.

The project includes:

- a responsive homepage;
- a presentation / About section;
- a catalog of 3D models;
- reusable model cards;
- dynamic model detail pages;
- a posts section;
- dynamic post pages;
- responsive layouts across different screen sizes.

---

## Preview

### Home

![PrintForge — Home](public/readme/printforge-home.png)

### Models 

![PrintForge — 3D Model Details](public/readme/printforge-models.png)

### Model Details

![PrintForge — 3D Model Details](public/readme/printforge-model.png)

---

## Key Features

- Responsive interface
- Next.js App Router architecture
- TypeScript with strict typing
- Reusable React components
- 3D models catalog
- Dynamic model detail pages
- Posts listing
- Dynamic post pages
- Local structured data
- Dynamic routing using URL parameters
- Responsive images
- Custom typography
- Tailwind CSS styling

---

## Tech Stack

### Frontend

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**

### Next.js Features

- App Router
- Server Components
- Dynamic Routes
- `next/image`
- `next/font`
- File-based routing

### Development

- Git
- GitHub
- npm

---

## Project Structure

The project follows the Next.js App Router architecture and separates pages, components, assets and data.

```text
src/
├── app/
│   ├── 3d-models/
│   │   ├── [id]/
│   │   └── page.tsx
│   │
│   ├── posts/
│   │   ├── [id]/
│   │   └── page.tsx
│   │
│   ├── assets/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│
└── data/
```

The exact structure may evolve as the project is extended.

---

## Dynamic Routing

One of the main objectives of PrintForge was to practice dynamic routing with the Next.js App Router.

For example, the models catalog provides access to individual model pages through routes such as:

```text
/3d-models/[id]
```

The route parameter is used to retrieve the corresponding model data and generate the appropriate detail page.

The same principle is used for posts:

```text
/posts/[id]
```

This architecture makes it possible to reuse a single page structure for multiple pieces of content instead of creating a separate page manually for every model or post.

---

## Data

The 3D models displayed by the application are based on structured local data.

This separation between **data and presentation** allows reusable components such as model cards and dynamic detail pages to consume the same data source.

It also makes the project easier to evolve toward an external API or database in the future.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Pikero-bx33/printforge.git
cd printforge
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

in your browser.

---

## What I Learned

PrintForge was built as part of my progression from React toward a deeper understanding of Next.js.

The project helped me strengthen my understanding of:

- the difference between a traditional React application and a Next.js application;
- the App Router architecture;
- file-based routing;
- dynamic routes and route parameters;
- Server Components;
- reusable component architecture;
- TypeScript in a Next.js project;
- separating application data from UI components;
- responsive design with Tailwind CSS;
- structuring a multi-page frontend application.

It also provided a practical foundation for using Next.js on larger personal projects.

---

## Future Improvements

PrintForge is completed within its initial learning scope, but several improvements could be explored in the future:

- search and filtering for 3D models;
- categories and tags;
- favorites;
- user accounts;
- model uploads;
- external API or database integration;
- improved model galleries;
- additional accessibility and SEO improvements;
- automated testing.

These features are intentionally outside the current project scope but represent possible directions for future development.

---

## Related Project

A detailed case study of PrintForge, including the project objectives, architecture, challenges and key learnings, is available on my personal portfolio:

**Case Study:**  
https://guillaume-legros.vercel.app/en/projects/printforge

**Live Demo:**  
https://printforge-phi.vercel.app

---

## Author

**Guillaume Legros**

Business Development · E-commerce · Digital Marketing · Web Development

**Portfolio:**  
https://guillaume-legros.vercel.app