# PrimeEstate

# LiveLink https://property-website-self.vercel.app/

PrimeEstate is a modern real-estate property listing website built with Next.js, React, Sanity CMS, and Tailwind CSS.

## Features

- Property listings
- Property detail pages
- Property search
- Search by title or location
- Filter by listing type
- Filter by property type
- Maximum price filter
- Sort by newest
- Sort by oldest
- Sort by price: low to high
- Sort by price: high to low
- Sort by title A-Z
- Featured properties
- Responsive design
- Sanity CMS integration
- Property image galleries
- Property inquiry form
- Contact page
- Contact form
- Phone and email contact
- WhatsApp contact
- Vercel deployment

## Tech Stack

- Next.js
- React
- JavaScript
- Tailwind CSS
- Sanity CMS
- GROQ
- Web3Forms
- Vercel

## Getting Started

### Install dependencies

```bash
npm install

Environment Variables

Create a .env.local file:

NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_key
SANITY_WRITE_TOKEN=your_sanity_write_token

Never commit .env.local to GitHub.

Development

Run the development server:

npm run dev

Open:

http://localhost:3000
Production

Build the project:

npm run build

Start the production server:

npm start
Sanity CMS

PrimeEstate uses Sanity CMS to manage property listings.

Each property can contain:

Title
Listing type
Property type
Price
Location
Bedrooms
Bathrooms
Area
Description
Images
Featured status
Slug

Sanity automatically provides _createdAt and _updatedAt, which can be used for property sorting.

Property Search and Filters

Users can search properties by:

Title
Location

Available filters:

All Listings
For Sale
For Rent
Apartment
House
Villa
Land
Commercial
Maximum price
Property Sorting

Users can sort listings by:

Newest
Oldest
Price: Low to High
Price: High to Low
Title: A-Z
Contact Forms

The contact and property inquiry forms use Web3Forms.

Required environment variable:

NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_key
Demo Data

A seed script can be used to create demo property listings and upload property images to Sanity.

Run:

node seed.js

Do not run the seed script repeatedly unless you want to create additional properties.

Deployment

PrimeEstate can be deployed using Vercel.

After connecting the GitHub repository to Vercel:

git add .
git commit -m "Update website"
git push

Vercel will automatically deploy the new commit when Git integration is enabled.

Security

Do not commit API keys or other secrets.

Recommended .gitignore:

.env
.env.local
.env.production
.env.development
Future Improvements
Admin dashboard
User authentication
Property favorites
Property comparison
Map integration
Advanced location search
Pagination
Agent profiles
Mortgage calculator
SEO optimization
Analytics
Email notifications
WhatsApp automation
License

This project is intended for personal and commercial development.

Author
Gigawashu Das
```
