import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Next.js Boilerplate',
  description: 'Starter code for a Next.js application with Tailwind CSS and TypeScript.',
};

export default function IndexPage() {
  return (
    <>
      <h2 className="mt-5 text-2xl font-bold">
        Boilerplate code for your Next.js project with Tailwind CSS
      </h2>
      <p className="text-base">
        This starter includes the pieces that run without extra vendor accounts:
      </p>
      <ul className="mt-3 text-base">
        <li>Next.js with the App Router</li>
        <li>TypeScript</li>
        <li>Tailwind CSS</li>
        <li>Clerk sign-in, sign-up, and account pages</li>
        <li>Oxlint, Oxfmt, Lefthook, and Commitlint</li>
        <li>SEO metadata, sitemap, and robots.txt</li>
      </ul>
    </>
  );
}
