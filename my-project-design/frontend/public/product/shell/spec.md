# Application Shell Specification

## Overview
The Finassist application uses a persistent sidebar navigation layout optimized for desktop dashboards. It provides quick access to all key modules (Market Data, Portfolio, AI Analyst) while maximizing screen real estate for data visualization.

## Navigation Structure
- **Dashboard** → Dashboard & Market Data
- **Portfolios** → Portfolio Manager
- **AI Analyst** → AI Analyst
- **Reports** → Reports Center
- **Data Status** → Data Ingestion & Storage
- **AI Safety** → AI Evaluation & Safety

## User Menu
- **Location:** Bottom of the sidebar
- **Contents:** User avatar, name/email, settings link, logout button

## Layout Pattern
- **Sidebar:** Fixed width (240px) on desktop, collapsible to icon-only or hidden on smaller screens.
- **Main Content:** Fluid width area to the right of the sidebar.
- **Header:** Optional mobile header for toggling the sidebar.

## Responsive Behavior
- **Desktop (lg+):** Sidebar is permanently visible.
- **Tablet (md):** Sidebar collapses to icons (rail).
- **Mobile (sm):** Sidebar is hidden behind a hamburger menu/drawer.

## Design Notes
- Uses the "Inter" font for UI elements.
- Active nav items use the Primary brand color (Blue).
- Backgrounds use the Neutral palette (Slate) for subtle separation.
- Dark mode support is essential for financial charts.
