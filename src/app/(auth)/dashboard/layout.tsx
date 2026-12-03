import { SignOutButton } from '@clerk/nextjs';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BaseTemplate } from '@/templates/BaseTemplate';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Manage your account from the dashboard.',
};

export default function DashboardLayout(props: { children: React.ReactNode }) {
  return (
    <BaseTemplate
      leftNav={
        <>
          <li>
            <Link href="/dashboard" className="border-none text-gray-700 hover:text-gray-900">
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/user-profile"
              className="border-none text-gray-700 hover:text-gray-900"
            >
              Manage your account
            </Link>
          </li>
        </>
      }
      rightNav={
        <li>
          <SignOutButton>
            <button className="border-none text-gray-700 hover:text-gray-900" type="button">
              Sign out
            </button>
          </SignOutButton>
        </li>
      }
    >
      {props.children}
    </BaseTemplate>
  );
}
