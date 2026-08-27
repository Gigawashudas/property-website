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

export const singlePropertyQuery = `*[_type == "property" && slug.current == $slug][0]{
  _id,
  title,
  listingType,
  propertyType,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  description,
  images,
  "slug": slug.current
}`;