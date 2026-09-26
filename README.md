# Bucharest SpotFinder — Local Discovery Web App

An interactive, highly visual React web application designed to help users explore and discover venue recommendations across Bucharest based on highly tailored preferences.

Built with a strong focus on UI/UX design, custom filtering algorithms, direct external search integrations, and user feedback mechanisms, structured to be deployed publicly with SEO optimization in mind.

## Key Features

- **Multi-Criteria Filtering System**: Filter venues by type (bar, club, restaurant, cafe), music genre, price range, neighborhood/location, and remote-work suitability (Wi-Fi/laptop friendly).
- **Interactive Results View**: Clean, visual card layout highlighting venue aesthetics, atmosphere, and essential metadata.
- **Direct Search Integration**: One-click direct link integration with Google Search for instant venue validation, reviews, and maps directions.
- **Suggestion & Feedback System**: Integrated email form allowing users to submit new venue suggestions or report updates.
- **SEO & Production-Ready Architecture**: Structured for search engine indexing and public deployment.

## Quickstart

```bash
# Clone the repository
git clone [https://github.com/your-username/bucharest-spotfinder.git](https://github.com/your-username/bucharest-spotfinder.git)
cd bucharest-spotfinder

# Install dependencies
npm install

# Start local development server
npm start
```

The app will run locally at `http://localhost:3000`.

## Build & Deployment

```bash
# Generate optimized production bundle
npm run build
```

The output in the `build/` folder is ready for public hosting (Vercel, Netlify, or GitHub Pages).

## Tech Stack

- **Frontend**: React.js, JavaScript (ES6+), HTML5, CSS3 / Modern UI Design
- **State & Data Handling**: React Hooks & Custom Filtering Logic
- **Services**: Email Integration Service, Dynamic Google Search Links
- **Tooling**: Create React App, Webpack, Babel