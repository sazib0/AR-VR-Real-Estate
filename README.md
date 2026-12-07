# VR Estate

VR Estate is a real-estate browsing demo built with Next.js. It presents sample property listings, property detail pages, and embedded virtual-tour views in a responsive interface.

## Features

- Browse sample properties with price, location, and property details.
- Adjust the price range to filter the listing grid.
- Open a property details page or its embedded tour view.
- Use the account page to preview profile, saved-property, and recently viewed layouts.
- Switch between light and dark themes.
- Use the responsive navigation and property search dialog.

## Screenshots

![VR Estate property experience](Demo%20Image/vr.png)

![VR Estate virtual and augmented reality concept](Demo%20Image/vrar.png)

## Tech Stack

- [Next.js](https://nextjs.org/) 13 with the App Router
- React 18 and TypeScript
- Tailwind CSS
- Radix UI-based components and Lucide icons

## Getting Started

### Requirements

- Node.js and npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

```bash
npm run build   # Create a production build
npm start       # Run the production server
npm run lint    # Run the Next.js linter
```

## Main Routes

| Route | Description |
| --- | --- |
| `/` | Landing page introducing the property-browsing experience |
| `/properties` | Sample listings and price-range filtering |
| `/properties/[id]` | Details for a selected property |
| `/properties/[id]/vr` | Embedded tour view for a selected property |
| `/account` | Demo profile, saved properties, and recently viewed properties |

## Project Structure

```text
app/                 App Router pages and global styles
  account/           Account demo page
  properties/        Listing, detail, and tour pages
components/          Shared layout, search, theme, and UI components
  ui/                Reusable interface primitives
hooks/               Shared React hooks
lib/                 Sample property data and utility functions
Demo Image/          Project screenshots
```

## Data and Demo Scope

Property content is currently defined as local sample data in `lib/properties.ts`. This project does not include a connected property database, real authentication, or persistent account data. The account page is a front-end demonstration, and the tour views display the URLs supplied by the sample property records.
