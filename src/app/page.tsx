import { PawPrint, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

const features = [
  {
    title: 'Smart Pet Scheduler',
    description: 'AI-powered daily schedules for your dog’s needs, from walks to vet visits.',
    link: '/daily-planner',
    icon: PawPrint,
  },
  {
    title: 'Grooming Services',
    description: 'Book professional grooming services like baths and nail trims with ease.',
    link: '/grooming',
    icon: PawPrint,
  },
  {
    title: 'OLX Dog Market',
    description: 'Find your next furry friend or a new home for one in our community marketplace.',
    link: '/olx-market',
    icon: PawPrint,
  },
  {
    title: 'Curated Store',
    description: 'Shop for the best food, toys, and accessories for your beloved pet.',
    link: '/store',
    icon: PawPrint,
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="container z-10 mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
            <PawPrint className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline">Hound Hub</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="relative py-20 text-center sm:py-32">
            <div
                aria-hidden="true"
                className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-20"
            >
                <div className="h-32 bg-gradient-to-br from-primary to-accent blur-[106px] sm:h-48"></div>
                <div className="h-48 bg-gradient-to-r from-accent to-secondary blur-[106px] sm:h-64"></div>
            </div>
            <div className="container relative mx-auto px-4">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
              The Smart Hub for Every Hound’s
              <br />
              <span className="text-primary">Health, Happiness, and Home.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Manage your dog's life effortlessly. From AI-generated schedules to a marketplace for everything dog-related.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard">
                  Explore Features
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-primary font-headline">Everything Your Dog Needs</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                One Place for Total Pet Care
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none md:grid-cols-2">
                {features.map((feature) => (
                  <div key={feature.title} className="flex flex-col">
                    <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-foreground">
                      <feature.icon className="h-5 w-5 flex-none text-primary" aria-hidden="true" />
                      {feature.title}
                    </dt>
                    <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                      <p className="flex-auto">{feature.description}</p>
                      <p className="mt-6">
                        <Button variant="link" asChild className="p-0 h-auto">
                            <Link href={feature.link}>
                                Learn more <span aria-hidden="true" className="ml-1">→</span>
                            </Link>
                        </Button>
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        
        <section className="container mx-auto px-4 py-20 sm:py-32">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Join the <span className="text-primary">Hound Hub</span> Community</h2>
                    <p className="mt-6 text-lg leading-8 text-muted-foreground">Become part of a growing family of dog lovers. Share, learn, and connect with others who care about their pets as much as you do. Sign up today and give your hound the hub they deserve.</p>
                    <div className="mt-8">
                        <Button size="lg" asChild>
                            <Link href="/signup">Create Your Account</Link>
                        </Button>
                    </div>
                </div>
                <div className="relative h-80 w-full lg:h-96">
                    <Image
                        src="https://placehold.co/600x400.png"
                        alt="Happy dogs"
                        data-ai-hint="happy dogs"
                        fill
                        className="rounded-xl object-cover shadow-lg"
                    />
                </div>
            </div>
        </section>

      </main>
      <footer className="border-t bg-card">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Hound Hub. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
