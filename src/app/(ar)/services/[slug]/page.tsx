import { ServiceDetailPage } from "@/components/service-detail-page";
import { services } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return createPageMetadata(`/services/${slug}`, "ar");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ServiceDetailPage slug={slug} language="ar" />;
}
