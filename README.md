# Cafe Menu

A simple web-based café menu and billing interface built with HTML and a Python build script. It separates layout components, page templates, and menu data so items and prices are easy to update.

## Project Structure

- `index.html` — Landing / home page
- `menu.html` — Café menu display page
- `billing.html` — Order summary and billing page
- `build.py` — Script to compile components and data into the HTML pages
- `components/` — Reusable UI snippets (headers, footers, cards)
- `data/` — Menu items, categories, and pricing data
- `pages/` — Source page layouts

## Getting Started

1. Run the build script to generate or update the pages:
   ```bash
   python build.py