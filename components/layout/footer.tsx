import { DISCLAIMER_TEXT } from '@/data/constants';

export function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-16">
      <div className="container mx-auto px-4">
        <p className="text-xs text-muted-foreground max-w-2xl">
          {DISCLAIMER_TEXT}
        </p>
        <p className="text-xs text-muted-foreground mt-4">
          © {new Date().getFullYear()} Manuel Flores. Built with care for independent artists.
        </p>
      </div>
    </footer>
  );
}
