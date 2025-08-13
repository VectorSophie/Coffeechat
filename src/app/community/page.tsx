import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { UserProfileCard } from '@/components/community/user-profile-card';
import type { UserProfile } from '@/types';

const users: UserProfile[] = [
  {
    id: '1',
    name: 'Jane Doe',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'portrait photography',
    title: 'Contemporary Artist',
    location: 'New York, USA',
    bio: 'Exploring the intersection of art and technology. Passionate about creating inclusive spaces.',
    skills: ['Oil Painting', 'Digital Art', 'Curating'],
  },
  {
    id: '2',
    name: 'John Smith',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'professional headshot',
    title: 'Sculptor & Woodworker',
    location: 'London, UK',
    bio: 'Crafting stories from reclaimed materials. Believer in sustainable art practices.',
    skills: ['Sculpture', 'Woodworking', 'Sustainability'],
  },
  {
    id: '3',
    name: 'Alex Ray',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'developer portrait',
    title: 'Generative Artist & Coder',
    location: 'Tokyo, Japan',
    bio: 'Code is my canvas. Creating generative art that challenges perception.',
    skills: ['p5.js', 'Creative Coding', 'AI Art'],
  },
  {
    id: '4',
    name: 'Emily White',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'person smiling',
    title: 'Watercolorist',
    location: 'Paris, France',
    bio: 'Capturing moments of serenity in nature with watercolor.',
    skills: ['Watercolor', 'Illustration', 'Plein Air'],
  },
    {
    id: '5',
    name: 'Carlos Green',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'man with glasses',
    title: 'Photographer',
    location: 'Berlin, Germany',
    bio: 'Finding beauty in the urban landscape through my lens.',
    skills: ['Photography', 'Photo Editing', 'Urban Exploration'],
  },
  {
    id: '6',
    name: 'Sofia Loren',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman looking away',
    title: 'Ceramic Artist',
    location: 'Rome, Italy',
    bio: 'Shaping clay into forms that speak of transformation and growth.',
    skills: ['Ceramics', 'Pottery', 'Glazing'],
  },
];


export default function CommunityPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 font-headline">Our Community</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Connect with creators, professionals, and enthusiasts.
      </p>

      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search by name, skill, or location..." className="pl-10" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {users.map((user) => (
          <UserProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
