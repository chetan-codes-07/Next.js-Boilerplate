import type { Metadata } from 'next';

type PortfolioDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Array.from({ length: 6 }, (_, i) => ({
    slug: `${i}`,
  }));
}

export async function generateMetadata(props: PortfolioDetailPageProps): Promise<Metadata> {
  const { slug } = await props.params;

  return {
    title: `Portfolio ${slug}`,
    description: `Portfolio ${slug} description`,
  };
}

export default async function PortfolioDetailPage(props: PortfolioDetailPageProps) {
  const { slug } = await props.params;

  return (
    <>
      <h1 className="capitalize">{`Portfolio ${slug}`}</h1>
      <p>Sample project page. Replace this copy with the work you want to show.</p>
    </>
  );
}

export const dynamicParams = false;
