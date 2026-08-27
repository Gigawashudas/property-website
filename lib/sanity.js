import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
    projectId: '17fkvbdc', // your project ID from Step 1c
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: true, // faster, cached reads — fine for public listing data
});

const builder = imageUrlBuilder(client);
export const urlFor = (source) => builder.image(source);