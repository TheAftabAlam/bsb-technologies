import { Moved, movedMeta } from "@/components/layout/moved";
import { projects } from "@/data/products";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: PageProps<"/portfolio/[slug]">) => movedMeta(`/products/${(await params).slug}/`);

export default async function Page({ params }: PageProps<"/portfolio/[slug]">) {
  return <Moved to={`/products/${(await params).slug}/`} />;
}
