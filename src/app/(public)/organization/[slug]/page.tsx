import { getEvents, getEventsByAuthor } from "@/modules/events/get-event";
import { notFound } from "next/navigation";
import MiniDrawer from "../../_components/MiniDrawer";
import { SectionCard3 } from "../../_components/client/SectionCard3";
import { Button } from "antd";
import OrganizationEvent from "../../_components/client/OrganizationEvent";
import FooterSile from "../../_components/footer-slie";
import { getAuthorById } from "@/modules/authors/get-author";
import { getFollowByAuthor } from "@/modules/interactions/get-follow";
import OrganizationTitle from "../../_components/client/OrganizationTitle";
import { getSession } from "@/modules/auth/get-session";

export default async function Page({ params: { slug = '' }, searchParams }: {
  params: any;
  searchParams?: any;
}) {

  if (!slug) {
    return notFound();
  }

  const author = await getAuthorById(slug);

  if (!author) {
    return notFound();
  }
  const session = await getSession();
  const user = session?.user || null;

  const events = await getEventsByAuthor(author.id);

  console.log('author', author);

  const follows = await getFollowByAuthor(author.id);
  console.log('follows', follows);


  return (
    <div className='w-full section-full'>
      <MiniDrawer />

      <div className='w-full flex-center'>
        <div className="flex flex-col justify-between gap-10 session-width">
          <OrganizationTitle user={user} author={author} events={events} follows={follows} />
          <div className="w-full flex justify-between items-center">
            <OrganizationEvent events={events} />
          </div>
        </div>
      </div>
      <FooterSile />

    </div>
  );
}
