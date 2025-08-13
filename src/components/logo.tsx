import { Coffee } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
      <Coffee className="h-6 w-6" />
      <span className="font-bold text-lg font-headline">ESG 커피 커넥트</span>
    </Link>
  );
}
