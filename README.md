# PokemonAssessment

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.11.
node v24.15.0

# PokimonAssessment

PokimonApp is a small Angular 21 application that browses Pokémon list and details using server-side rendering, standalone components, and reactive Signals.

## Run locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Open `http://localhost:4200/` in your browser.

## Build

Create a production build:

```bash
npm run build
```


## Testing

Run unit tests:

```bash
npm test
```

## Design decisions

- Standalone components for better modularity and simpler imports.
- Server-side rendering with `@angular/ssr` to support faster first paint and SEO.
- Route-based architecture, including a dedicated 404 page for unmatched routes and an error  while enter invalid id 


## Challenges solved

- Added a not-found page instead of silent wildcard redirects.
- Updated the browser title to show the selected Pokémon name.


## Notes

- The app reads the PokeAPI base URL from `src/environments/environment.ts`.
- The wildcard route is now handled by a dedicated `NotFound` component.
