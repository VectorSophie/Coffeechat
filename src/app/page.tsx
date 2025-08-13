import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette, CalendarHeart, Users, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary/10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  연결하고, 창조하고, 영감을 주세요
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  ESG 커피 커넥트는 의미 있는 연결을 위한 플랫폼으로, 다양한 창작자들의 예술을 선보이고 포용적인 커뮤니티를 육성합니다.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/community">
                    커뮤니티 참여하기
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                   <Link href="/exhibition">
                    예술 작품 둘러보기
                  </Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://placehold.co/600x600.png"
              width="600"
              height="600"
              alt="Hero"
              data-ai-hint="diverse people talking"
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">주요 기능</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">우리가 제공하는 것</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                포용성, 창의성, 연결을 위해 설계된 공간을 발견하세요.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            <FeatureCard
              icon={<Palette className="w-8 h-8 text-primary" />}
              title="예술 작품 전시"
              description="재능 있는 예술가들의 다양한 작품 컬렉션을 둘러보세요. 영감을 주고 이야기를 전하는 작품을 찾아보세요."
              link="/exhibition"
            />
            <FeatureCard
              icon={<CalendarHeart className="w-8 h-8 text-primary" />}
              title="이벤트 & 커피챗"
              description="워크숍, 강연, 그리고 편안한 커피챗에 참여하세요. 다른 사람들과 연결하기 위해 가상 또는 오프라인 만남을 예약하세요."
              link="/events"
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-primary" />}
              title="포용적인 커뮤니티"
              description="모든 배경의 창작자, 전문가, 그리고 열정가들로 구성된 지원 네트워크의 일원이 되세요."
              link="/community"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, link }: { icon: React.ReactNode; title: string; description: string; link: string }) {
  return (
    <div className="grid gap-4 p-6 rounded-lg shadow-md bg-card transition-transform hover:scale-105 hover:shadow-xl">
        <div className="flex items-center gap-4">
            {icon}
            <h3 className="text-lg font-bold font-headline">{title}</h3>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
        <Link href={link} className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent">
            더 알아보기 <ArrowRight className="w-4 h-4" />
        </Link>
    </div>
  )
}
