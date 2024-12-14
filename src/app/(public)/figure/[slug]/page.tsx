import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import ClientCommopment from "./client";
import { getMetaSeo } from "@/utils/metaseo-utils";


export async function generateMetadata({ params: { slug = '' } }: { params: { slug: string } }) {
  if (!slug) {
    return getMetaSeo();
  }

  const author = await getAuthorById(slug);

  if (!author) {
    return getMetaSeo();
  }

  const metaSeo = getMetaSeo(author);

  return {
    ...metaSeo,
  };
}

export default async function Page({ params: { slug = '' } }: {
  params: any;
}) {

  if (!slug) {
    return notFound();
  }

  const author = await getAuthorById(slug);

  if (!author) {
    return notFound();
  }

  return (
    <ClientCommopment author={author} />
  );
}
