import { Card } from '@/components/ui/card';
import { EducationalSection } from './educational-section';
import { educationalSections } from '@/data/educational-content';

export function EducationalSections() {
  return (
    <Card className="divide-y divide-border hover-card">
      {educationalSections.map((section, index) => (
        <EducationalSection
          key={section.id}
          title={section.title}
          question={section.question}
          content={section.content}
          icon={section.icon}
          defaultOpen={index === 0}
        />
      ))}
    </Card>
  );
}
