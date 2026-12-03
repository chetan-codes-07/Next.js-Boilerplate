'use client';

import NextError from 'next/error';

export default function GlobalErrorPage(props: { error: Error & { digest?: string } }) {
  void props.error;

  return (
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
