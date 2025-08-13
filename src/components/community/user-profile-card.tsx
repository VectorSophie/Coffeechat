import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { UserProfile } from '@/types';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import Link from 'next/link';

interface UserProfileCardProps {
  user: UserProfile;
}

export function UserProfileCard({ user }: UserProfileCardProps) {
  return (
    <Card className="flex flex-col text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="flex flex-col items-center pt-6">
        <Avatar className="w-24 h-24 mb-4 border-4 border-background ring-2 ring-primary">
          <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint={user.aiHint} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h3 className="text-xl font-bold font-headline">{user.name}</h3>
        <p className="text-sm text-primary">{user.title}</p>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground px-2">{user.bio}</p>
      </CardContent>
      <CardFooter className="flex flex-col items-center pb-6 gap-4">
        <div className="flex flex-wrap justify-center gap-1">
          {user.skills.slice(0, 2).map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
        </div>
        <Button asChild className="w-full">
            <Link href="/profile">View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
