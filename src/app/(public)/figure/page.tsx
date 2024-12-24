import { getPostByCategory, getPostTopFigure } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";
import { getTopFigure } from "@/modules/authors/get-author";

export default async function Page({ }) {

  const topFigure = await getPostTopFigure(0, 17);

  const celebrities = await getTopFigure();

  if (!topFigure) {
    return notFound();
  }

  return (
    <LayoutMain>
      <ClientCommopment posts={topFigure} celebrities={celebrities} />
    </LayoutMain>
  );
}
