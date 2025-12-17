import { groq } from 'next-sanity';

export const articlesQuery = groq`
  *[_type == "article"] | order(publishedAt desc) {
    _id,
    title,
    content,
    "imageUrl": coalesce(image.asset->url, imageUrl),
    publishedAt
  }
`;

export const articleByIdQuery = groq`
  *[_type == "article" && _id == $id][0] {
    _id,
    title,
    content,
    "imageUrl": coalesce(image.asset->url, imageUrl),
    publishedAt
  }
`;
