import { ClerkProvider } from '@clerk/nextjs';

export default function AuthLayout(props: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      appearance={{
        cssLayerName: 'clerk',
      }}
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
      afterSignOutUrl="/"
    >
      {props.children}
    </ClerkProvider>
  );
}
