import { SignUp } from '@clerk/nextjs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign up',
  description: 'Create an account.',
};

export default function SignUpPage() {
  return <SignUp path="/sign-up" />;
}
