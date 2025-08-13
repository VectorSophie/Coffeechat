import { ArtworkCard } from '@/components/exhibition/artwork-card';
import type { Artwork } from '@/types';

const artworks: Artwork[] = [
  {
    id: '1',
    title: 'Chromatic Aberration',
    artistName: 'Jane Doe',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'abstract painting',
    description: 'A vibrant exploration of color and light, representing the beautiful chaos of urban life. Created using a mix of oil and acrylic on canvas.',
    medium: 'Oil on canvas',
    dimensions: '24" x 36"',
    price: 1200,
  },
  {
    id: '2',
    title: 'Silent Watcher',
    artistName: 'John Smith',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'modern sculpture',
    description: 'A minimalist sculpture crafted from reclaimed wood, symbolizing the quiet strength and resilience of nature.',
    medium: 'Reclaimed wood',
    dimensions: '12" x 48" x 10"',
    price: 2500,
  },
  {
    id: '3',
    title: 'Digital Dreams',
    artistName: 'Alex Ray',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'digital art',
    description: 'A generative art piece created with code, exploring the intersection of human creativity and artificial intelligence.',
    medium: 'Digital Print',
    dimensions: '30" x 30"',
    price: 800,
  },
  {
    id: '4',
    title: 'Coastal Serenity',
    artistName: 'Emily White',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'watercolor landscape',
    description: 'A delicate watercolor painting capturing the tranquil beauty of the coast at dawn.',
    medium: 'Watercolor on paper',
    dimensions: '18" x 24"',
    price: 950,
  },
    {
    id: '5',
    title: 'Urban Jungle',
    artistName: 'Carlos Green',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'street photography',
    description: 'A black and white photograph that finds the hidden patterns and geometry within the city architecture.',
    medium: 'Photography',
    dimensions: '20" x 28"',
    price: 600,
  },
  {
    id: '6',
    title: 'Metamorphosis',
    artistName: 'Sofia Loren',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'ceramic art',
    description: 'A series of ceramic vessels representing personal growth and transformation.',
    medium: 'Ceramics',
    dimensions: 'Varies',
    price: 1800,
  },
];

export default function ExhibitionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 font-headline">Artwork Exhibition</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Discover unique pieces from our talented community of artists.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
}
