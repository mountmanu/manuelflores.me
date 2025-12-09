import { Calculator } from '@/components/calculator/calculator';
import { EducationalSections } from '@/components/education/educational-sections';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <section className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Finally understand your{' '}
          <span className="gradient-text glow-text">streaming royalties</span>
        </h1>
        <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
          See not just what you&apos;ll earn, but why. Built for independent artists.
        </p>
      </section>

      <div className="max-w-4xl mx-auto space-y-10 md:space-y-12">
        <Calculator />

        <section>
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-center">
            Understanding Your Royalties
          </h2>
          <EducationalSections />
        </section>
      </div>
    </div>
  );
}
