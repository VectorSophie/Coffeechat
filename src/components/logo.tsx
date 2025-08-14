import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
      <Image
        src="/images/logo.png" 
        alt="울림아트 로고"
        width={64}  
        height={64}
        className="object-contain"
      />
      <span className="font-bold text-lg font-headline">울림아트</span>
    </div>
  );
}
