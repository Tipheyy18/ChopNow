# ChopNow

ChopNow is a React food-delivery interface built with Vite. Phase 1's homepage
and About section, Phase 2's local menu and restaurant listings, and Phase 3's
client-side cart and demo checkout are in place. Phase 6 has started with a
local mock API for practicing Fetch API integration.

## Getting started

```powershell
npm install
npm run dev:api
```

In a second terminal, start the frontend:

```powershell
npm run dev
```

The mock API serves meals and restaurants at `http://127.0.0.1:3001`; Vite
proxies `/api` requests to it. Vite prints the frontend URL in its terminal.
Use `Ctrl+C` in each terminal to stop the servers.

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
  data/
    meals.js             Sample meal data shared by the homepage and menu
    restaurants.js       Sample restaurant data shared by the homepage and listing
    pricing.js           Shared sample delivery fee
  services/
    catalogApi.js        Fetches meal and restaurant data from the API
  context/
    CartContext.jsx      Cart state and localStorage persistence
  utils/
    formatNaira.js       Shared Naira price formatting
  components/
    Button.jsx           Shared button and link styles
    CategoryCard.jsx     Reusable food category card
    FoodCard.jsx         Reusable featured meal card
    RestaurantCard.jsx  Reusable restaurant card
    SectionHeading.jsx   Shared heading layout for homepage sections
    cart/
      CartDrawer.jsx     Cart drawer that opens over the current page
    home/
      CategorySection.jsx       Data-driven food category grid
      FeaturedMealsSection.jsx  Static sample meals and featured-food grid
      HeroSection.jsx           Homepage headline, food search, and hero image
      PopularRestaurantsSection.jsx Static restaurant listings and delivery details
      AboutSection.jsx          Brand story and menu call to action
      PromoBanner.jsx           Sample offer banner and food-section link
    layout/
      Footer.jsx         Shared site footer
      Navbar.jsx         Shared site navigation
  pages/
    CheckoutPage.jsx       Delivery form, order summary, and demo confirmation
    ExploreFoodPage.jsx    Menu with local search and category filters
    HomePage.jsx           Homepage sections
    RestaurantsPage.jsx    Restaurant list with local search and cuisine filters
  App.jsx                Main page composition
  index.css              Tailwind import and global styles
  main.jsx               React entry point and router provider
scripts/
  mock-api.js            Local development API serving sample catalog data
index.html               Browser document and page metadata
vite.config.js           Vite, React, and Tailwind plugin configuration
```

## Main packages

- `react` and `react-dom` build and render the user interface.
- `vite` runs the local development server and creates production builds.
- `@vitejs/plugin-react` enables React support in Vite.
- `tailwindcss` provides utility CSS classes; `@tailwindcss/vite` connects it to
  Vite.
- `react-router-dom` provides client-side navigation for the homepage, menu,
  restaurant, and checkout routes. The old `/cart` URL redirects home; cart
  actions are handled in the shared drawer.
- `oxlint` runs the project's code-quality checks.

## Phase 2: Food and restaurant browsing

Explore Food and Restaurants use local sample data. Search and filter controls
run in the browser, and the homepage search opens the menu with its query.

## Phase 3: Cart and checkout

The cart drawer supports quantity changes and persists cart items in
localStorage. Checkout shows a sample delivery fee and a demo confirmation.
Customer details and orders are not sent to a server or persisted in browser
storage, and payments are not processed.

## Phase 6: API integration, testing, and deployment

The local mock API serves the existing sample data at `GET /api/meals` and
`GET /api/restaurants`. Both browse pages load their listings with Fetch API
and show loading, error, and retry states. This mock API is for development and
learning only; it is not a production backend, and the cart and checkout are
not connected to a real service yet.
