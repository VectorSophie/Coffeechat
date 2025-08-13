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
                  Connect, Create, and Inspire
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  ESG Coffee Connect is a platform for meaningful connections, showcasing art from diverse creators, and fostering an inclusive community.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/community">
                    Join the Community
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                   <Link href="/exhibition">
                    Explore Art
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
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Features</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What We Offer</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Discover a space designed for inclusivity, creativity, and connection.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            <FeatureCard
              icon={<Palette className="w-8 h-8 text-primary" />}
              title="Artwork Exhibitions"
              description="Explore a diverse collection of artworks from talented artists. Find pieces that inspire and tell a story."
              link="/exhibition"
            />
            <FeatureCard
              icon={<CalendarHeart className="w-8 h-8 text-primary" />}
              title="Events & Coffee Chats"
              description="Join workshops, talks, and casual coffee chats. Schedule virtual or in-person meetings to connect with others."
              link="/events"
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-primary" />}
              title="Inclusive Community"
              description="Become part of a supportive network of creators, professionals, and enthusiasts from all backgrounds."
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
            Learn More <ArrowRight className="w-4 h-4" />
        </Link>
    </div>
  )
}
