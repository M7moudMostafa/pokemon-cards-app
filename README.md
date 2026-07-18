# Pokemon Cards App

A small Expo app that turns classic Pokemon stats into clean, readable trading cards.

This project is intentionally simple: it focuses on presenting a few Pokemon in a card layout with a reusable `PokemonCard` component, making it a good starting point for learning React Native, component props, and basic mobile UI styling.

## The idea

Instead of building a large Pokédex, this app keeps the experience focused. Each card highlights a Pokemon’s name, HP, type, moves, weaknesses, and artwork in a layout that feels like a collectible card rather than a plain data list.

That makes the app useful for:

- Practicing React Native component structure
- Learning how to pass data through props
- Building a visually clear mobile interface
- Experimenting with different card styles and themed badges

## Features

- Reusable Pokemon card component
- Type-based color accents and emoji badges
- Scrollable home screen with multiple Pokemon
- Simple data-driven layout that is easy to extend
- Expo-based setup for fast local development

## Tech Stack

- Expo 49
- React Native
- React 18

## Project Structure

- [App.js](App.js) - Main screen and Pokemon data
- [components/PokemonCard.js](components/PokemonCard.js) - Card UI and styling
- [assets/](assets) - Pokemon images used by the cards

## Getting Started

### Prerequisites

- Node.js installed
- Expo Go on a physical device, or an Android/iOS simulator

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npm start
```

You can also launch directly on a platform:

```bash
npm run android
npm run ios
npm run web
```

## How It Works

`App.js` defines the Pokemon data objects and passes them into `PokemonCard` as props. The card component then renders the name, HP, image, type, moves, and weaknesses in a consistent layout.

The card styling adapts to the Pokemon type, which gives each creature a slightly different visual identity while keeping the design cohesive.

## Customizing the App

You can extend the app by:

- Adding more Pokemon objects in [App.js](App.js)
- Creating new card variants in [components/PokemonCard.js](components/PokemonCard.js)
- Replacing the sample artwork in [assets/](assets)
- Expanding the type styling inside `getTypeDetails`

## What Makes This Project Nice To Read

The app is small on purpose, so the source is easy to follow and the interface is easy to scan. The result is a lightweight demo that feels polished without hiding the core React Native patterns underneath.

## Notes

- This project currently uses static Pokemon data, so it is best thought of as a UI demo and learning project.
- If you want, the next step could be turning it into a searchable Pokédex with fetched data.