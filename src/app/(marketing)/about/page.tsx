import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'About this Next.js starter.',
};

export default function AboutPage() {
  return (
    <p>
      Welcome to the About page. This starter is a Next.js application with Tailwind CSS and
      TypeScript.
    </p>
  );
}
