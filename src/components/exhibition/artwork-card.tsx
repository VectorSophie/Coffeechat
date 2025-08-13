import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Artwork } from '@/types';
import { ArrowRight } from 'lucide-react';
import { Badge } from '../ui/badge';

interface ArtworkCardProps {
  artwork: Artwork;
}

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <Link href={`/exhibition/${artwork.id}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={artwork.imageUrl}
              alt={artwork.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={artwork.aiHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-xl font-headline mb-1">{artwork.title}</CardTitle>
          <p className="text-sm text-muted-foreground">by {artwork.artistName}</p>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center">
          <Badge variant="secondary">{artwork.medium}</Badge>
          <div className="flex items-center text-primary group-hover:text-accent">
            <span className="text-sm font-semibold">View Details</span>
            <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
