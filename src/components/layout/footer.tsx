import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  return (
    <footer className="bg-muted/30 mt-auto">
      <div className="container mx-auto px-4 py-6 text-xs text-muted-foreground">
        <Separator className="mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className='text-center md:text-left flex items-center gap-2'>
            <Image
              src="/images/logo.png"
              alt="울림아트 로고"
              width={40}   // 원하는 크기로 조정 가능
              height={40}
              className="inline-block"
            />
            <p className="font-bold text-foreground mb-2">울림아트</p>
          </div>
          <div className="text-center md:text-left">
            <p>대표이사: 유현민 | 사업자등록번호: 634-33-01663</p>
            <p>사업장소재지: 울산광역시 남구 신복로46번길 7</p>
            <p>메일: <a href="mailto:juellhyun@gmail.com" className="hover:text-primary">juellhyun@gmail.com</a></p>
          </div>
          <div className="text-center md:text-right mt-4 md:mt-0">
            <p>&copy; {new Date().getFullYear()} 울림아트. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
