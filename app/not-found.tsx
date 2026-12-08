import { PageHero, Section, Button } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Page not found" title="We couldn't find that page." />
      <Section tone="paper">
        <Button href="/">Go to the home page</Button>
      </Section>
    </>
  );
}
