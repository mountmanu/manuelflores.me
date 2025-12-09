import { Calculator } from '@/components/calculator/calculator';
import { EducationalSections } from '@/components/education/educational-sections';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="container mx-auto px-4 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight">
            Manuel Flores
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6">
            <span className="gradient-text font-semibold">Artist Relations</span> | Business Development
          </p>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Helping independent artists navigate the music industry. 6+ years of experience
            bridging the gap between artists and opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="glow-button hover-button">
              <a href="#calculator">Try the Calculator</a>
            </Button>
            <Button variant="outline" asChild className="hover-button">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="container mx-auto px-4 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            About <span className="gradient-text">Me</span>
          </h2>
          <Card className="p-6 md:p-8 hover-card">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Background</h3>
                <p className="text-muted-foreground">
                  With over 6 years of experience in business development and client relations,
                  I transitioned from FinTech to the music industry to pursue my passion for
                  helping artists succeed.
                </p>
                <p className="text-muted-foreground">
                  As a bilingual professional (English/Spanish) based in Mexico, I bring a
                  unique perspective to the Latin American music market while maintaining
                  strong connections with global partners.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Music Background</h3>
                <p className="text-muted-foreground">
                  Beyond the business side, I&apos;m a DJ and electronic music producer. This
                  hands-on experience gives me genuine insight into the challenges artists
                  face—from production to distribution to getting paid.
                </p>
                <p className="text-muted-foreground">
                  I built this calculator because understanding streaming royalties shouldn&apos;t
                  require a finance degree. Artists deserve transparency.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* SKILLS/EXPERIENCE SECTION */}
      <section id="skills" className="container mx-auto px-4 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Skills & <span className="gradient-text">Experience</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                title: 'Business Development',
                description: '6+ years identifying opportunities and building strategic partnerships',
              },
              {
                title: 'Client/Artist Relations',
                description: 'Managing relationships and ensuring artist success and satisfaction',
              },
              {
                title: 'Data Analytics',
                description: 'Translating streaming data into actionable insights for artists',
              },
              {
                title: 'Music Production',
                description: 'Hands-on experience as a DJ and electronic music producer',
              },
              {
                title: 'Distribution Knowledge',
                description: 'Deep understanding of digital distribution and royalty systems',
              },
              {
                title: 'Bilingual Communication',
                description: 'Fluent in English and Spanish for global market reach',
              },
            ].map((skill) => (
              <Card key={skill.title} className="p-5 hover-card">
                <h3 className="font-semibold mb-2">{skill.title}</h3>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CALCULATOR SHOWCASE */}
      <section id="calculator" className="container mx-auto px-4 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              <span className="gradient-text glow-text">Streaming Royalty</span> Calculator
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
              See not just what you&apos;ll earn, but why. Built for independent artists
              who want to understand their streaming income.
            </p>
          </div>
          <Calculator />
        </div>
      </section>

      {/* EDUCATIONAL SECTION */}
      <section id="learn" className="container mx-auto px-4 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Understanding Your <span className="gradient-text">Royalties</span>
          </h2>
          <EducationalSections />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="container mx-auto px-4 py-16 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground mb-8">
            Whether you&apos;re an artist looking for guidance, a label seeking partnerships,
            or just want to chat about music—I&apos;d love to hear from you.
          </p>
          <Card className="p-6 md:p-8 hover-card glow-card">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <a
                  href="mailto:manuelfa92@gmail.com"
                  className="text-lg font-medium gradient-text hover:underline"
                >
                  manuelfa92@gmail.com
                </a>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/manuel-flores-90653060/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-medium gradient-text hover:underline"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
