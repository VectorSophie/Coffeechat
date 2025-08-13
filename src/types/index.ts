export type Artwork = {
  id: string;
  title: string;
  artistName: string;
  imageUrl: string;
  aiHint?: string;
  description: string;
  medium: string;
  dimensions: string;
  price: number;
};

export type UserProfile = {
  id: string;
  name: string;
  avatarUrl: string;
  aiHint?: string;
  title: string;
  location: string;
  bio: string;
  skills: string[];
};

export type Event = {
  id: string;
  title: string;
  date: Date;
  description: string;
  type: 'Coffee Chat' | 'Workshop' | 'Exhibition Opening';
  location: string;
  isVirtual: boolean;
};
