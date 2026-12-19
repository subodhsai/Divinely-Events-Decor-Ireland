import HomePage from "@/components/HomePage";
import { SECTIONS } from "@/lib/site";

// /story, /services, /packages, /work, /reviews, /enquire, /contact
// all serve the same one-page site; SectionRouter scrolls to the right section.
export const dynamicParams = false;

export function generateStaticParams() {
  return SECTIONS.map((section) => ({ section }));
}

export default function SectionPage() {
  return <HomePage />;
}
