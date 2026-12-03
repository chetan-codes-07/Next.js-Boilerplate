import Image from 'next/image';
import clerkLogo from '@/public/assets/images/clerk-logo-dark.png';

export const Sponsors = () => (
  <a
    aria-label="Visit Clerk"
    href="https://clerk.com?utm_source=github&utm_medium=sponsorship&utm_campaign=nextjs-boilerplate"
  >
    <Image
      src={clerkLogo}
      alt="Clerk – Authentication and user management for Next.js"
      width={220}
    />
  </a>
);
