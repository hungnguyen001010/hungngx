import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import OrganizationTitle from "./OrganizationTitle";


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
  // const session = await getSession();
  // const user = session?.user || null;

  // const events = await getEventsByAuthor(author.id);

  // console.log('author', author);

  // const follows = await getFollowByAuthor(author.id);
  // console.log('follows', follows);


  return (
    <div className='w-full flex-center'>
      <OrganizationTitle author={author} />
      {/* <FooterSile /> */}
    </div>
  );
}
