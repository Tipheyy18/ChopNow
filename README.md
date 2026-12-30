# ChopNow

ChopNow is a React food-delivery interface built with Vite. The current work is
limited to Phase 1: project setup and the first pieces of the user interface.

## Getting started

```powershell
npm install
npm run dev
```

Vite prints the local URL in the terminal. Use `Ctrl+C` to stop the development
server.

## Useful commands

```powershell
npm run build
npm run preview
npm run lint
```

## Project structure

```text
src/
  assets/                Images and other imported assets
  components/
    Button.jsx           Shared button and link styles
    CategoryCard.jsx     Reusable food category card
    FoodCard.jsx         Reusable featured meal card
    RestaurantCard.jsx  Reusable restaurant card
    SectionHeading.jsx   Shared heading layout for homepage sections
    home/
      CategorySection.jsx      Data-driven food category grid
      FeaturedMealsSection.jsx Static sample meals and featured-food grid
      HeroSection.jsx          Homepage headline, search-bar visual, and food image
      PopularRestaurantsSection.jsx Static restaurant listings and delivery details
      PromoBanner.jsx          Sample offer banner and food-section link
    layout/
      Footer.jsx         Shared site footer
      Navbar.jsx         Shared site navigation
  App.jsx                Main page composition
  index.css              Tailwind import and global styles
  main.jsx               React entry point and router provider
index.html               Browser document and page metadata
vite.config.js           Vite, React, and Tailwind plugin configuration
```

## Main packages

- `react` and `react-dom` build and render the user interface.
- `vite` runs the local development server and creates production builds.
- `@vitejs/plugin-react` enables React support in Vite.
- `tailwindcss` provides utility CSS classes; `@tailwindcss/vite` connects it to
  Vite.
- `react-router-dom` provides client-side navigation; `BrowserRouter` is set up
  at the application entry point for routes added later.
- `oxlint` runs the project's code-quality checks.
