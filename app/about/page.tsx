import { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin, ArrowLeft, Music, Briefcase, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About - StreamCalc',
  description: 'Why I built StreamCalc and how to get in touch.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Calculator
      </Link>

      <h1 className="text-4xl font-bold mb-8">Why I Built This</h1>

      {/* Story */}
      <Card className="p-6 mb-6 hover-card">
        <p className="text-muted-foreground leading-relaxed">
          I built this because I got tired of seeing artists confused about their
          royalty statements. The existing calculators just spit out a number — they
          don&apos;t explain why. This tool shows you the math so you actually understand
          what&apos;s happening with your money.
        </p>
        <p className="text-muted-foreground leading-relaxed mt-4">
          The #1 support question in artist relations is &quot;Why is my payment so
          low?&quot; I wanted to create something that answers that question before
          it&apos;s even asked.
        </p>
      </Card>

      {/* About Me */}
      <Card className="p-6 mb-6 hover-card">
        <h2 className="text-xl font-bold mb-4">About Me</h2>
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex items-start gap-3">
            <Briefcase className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>6+ years in business development and client relations</span>
          </li>
          <li className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Bilingual English/Spanish</span>
          </li>
          <li className="flex items-start gap-3">
            <Music className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <span>Independent music producer</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 text-primary mt-0.5 shrink-0 text-center">→</span>
            <span>Currently seeking Artist Relations roles where I can help artists succeed</span>
          </li>
        </ul>
      </Card>

      {/* Contact */}
      <Card className="p-6 mb-6 hover-card">
        <h2 className="text-xl font-bold mb-4">Get in Touch</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" asChild className="hover-button">
            <a href="mailto:manuelfa92@gmail.com">
              <Mail className="w-4 h-4 mr-2" />
              Email
            </a>
          </Button>
          <Button variant="outline" asChild className="hover-button">
            <a href="https://www.linkedin.com/in/manuel-flores-90653060/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4 mr-2" />
              LinkedIn
            </a>
          </Button>
        </div>
      </Card>

      {/* CTA */}
      <Card className="p-6 border-primary/50 bg-gradient-to-br from-primary/10 to-primary/5 hover-card glow-card">
        <h2 className="text-xl font-bold mb-2">Hiring for Artist Relations?</h2>
        <p className="text-muted-foreground mb-4">
          I&apos;d love to chat about how I can bring this same artist-first thinking
          to your team.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="glow-button">
            <Link href="/">Try the Calculator</Link>
          </Button>
          <Button variant="outline" asChild className="hover-button">
            <a href="mailto:manuelfa92@gmail.com">Contact Me</a>
          </Button>
        </div>
      </Card>
    </div>
  );
}
