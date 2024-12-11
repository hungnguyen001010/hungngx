import { notFound } from "next/navigation";
import { Flex } from "antd";
import { getEvents } from "@/modules/events/get-event";
import HeroSectionEvent from "./HeroSectionEvent/HeroSectionEvent";
import HeaderSection from "./HeaderSection";
import EventListSection from "./EventListSection";
import OrganizerSection from "./OrganizerSection";


export default async function Page() {

  return (
    <div className='w-full'>
      <Flex vertical className='w-full items-center' justify="center">
        <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">
          <HeroSectionEvent />
        </div>
        <HeaderSection />
        <EventListSection />
        <OrganizerSection />
        {/*<div className="min-h-[51rem] w-full max-h-[51rem] d-flex">
          <HeroSectionEvent />
        </div>
        <EventListSection /> */}
      </Flex>
    </div>
  );
}
