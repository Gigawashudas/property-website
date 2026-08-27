export const allPropertiesQuery = `*[_type == "property"] | order(_createdAt desc) {
  _id,
  title,
  listingType,
  propertyType,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  images,
  featured,
  "slug": slug.current
}`;