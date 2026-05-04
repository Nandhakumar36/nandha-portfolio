import { memo } from 'react';
import SectionWrapper, { SectionTitle } from '@/components/SectionWrapper';
import Timeline from '@/components/Timeline';
import { profile } from '@/data/profile';

const Experience = memo(() => {
  return (
    <SectionWrapper id="experience" className="bg-surface/30">
      <SectionTitle
        title="Work Experience"
        subtitle="My professional journey and key contributions"
      />
      <Timeline items={profile.experience} />
    </SectionWrapper>
  );
});

Experience.displayName = 'Experience';
export default Experience;
