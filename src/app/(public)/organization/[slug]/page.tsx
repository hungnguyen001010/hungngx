import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import OrganizationTitle from "./OrganizationTitle";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";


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
    <LayoutMain>
      <div className='w-full flex-center'>
        <OrganizationTitle author={author} />
        {/* <FooterSile /> */}
      </div>
    </LayoutMain >
  );
}
