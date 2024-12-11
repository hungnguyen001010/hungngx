import { getCategoryBySlug } from "@/modules/categories/get-category";
import { getPostByCategories } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import { SectionCard } from "../_components/client/SectionCard";
import MiniDrawer from "../_components/MiniDrawer";
import { DatePicker } from "antd";
import { RedoOutlined } from "@ant-design/icons";
import CarouselImage from "@/components/client/pages/home/carousel-image";
import CarouselHomeEvent from "@/components/client/pages/home/carousel-home-event";
import { getEvents } from "@/modules/events/get-event";
import { SectionCard2 } from "../_components/client/SectionCard2";
import { SectionCard3 } from "../_components/client/SectionCard3";
import DatePickerDrawer from "../_components/client/DatePickerDrawer";


export default async function Page({ params, searchParams }: {
  params: {};
  searchParams?: any;
}) {

  const date = searchParams['date'];

  const events = await getEvents(date);

  if (!events) {
    return notFound();
  }

  return (
    <div className='w-full section-full'>
      <CarouselHomeEvent />
      <MiniDrawer />

      <div className='w-full flex-center'>
        <div className="flex flex-col justify-between mt-10 gap-10 session-width" >
          <div className="w-full flex justify-between items-center">
            <div className="font-merr-slice text-[#142A6C]" >
              Events
            </div>
            <DatePickerDrawer />
          </div>

          <section className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {events.map((event, idx) => {
                return (<SectionCard3 key={idx} post={event} />)
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
