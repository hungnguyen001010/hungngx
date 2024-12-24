import { notFound } from "next/navigation";
import { Flex } from "antd";
import { getEvents } from "@/modules/events/get-event";
import HeroSectionEvent from "./HeroSectionEvent/HeroSectionEvent";
import HeaderSection from "./HeaderSection";
import EventListSection from "./EventListSection";
import OrganizerSection from "./OrganizerSection";
import { LayoutMain } from "../layout";
import EventTopSection from "./EventTopSection";
import { getTopOrganization } from "@/modules/authors/get-author";


export const metadata = {
  title: 'Sự kiện -Vietnam.vn',
  description: 'Thông tin tổ chức các sự kiện chính trị, ngoại giao, lịch sử, văn hoá, xã hội, du lịch, thể thao, khoa học công nghệ, nhân quyền tại Việt Nam và thế giới trên Vietnam.vn',
};

export default async function Page() {

  const topOrganization = await getTopOrganization();

  return (
    <LayoutMain>
      <div className='w-full'>
        <Flex vertical className='w-full items-center' justify="center">
          <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">
            <HeroSectionEvent type={0} />
          </div>
          <div className="w-full p-4 flex-col flex-center">
            <HeaderSection />
            <EventListSection />
          </div>

          <OrganizerSection topOrganization={topOrganization} />
          <div className="min-h-[51rem] w-full max-h-[51rem] d-flex mt-10">
            <HeroSectionEvent type={1} />
          </div>
          <EventTopSection />
        </Flex>
      </div>
    </LayoutMain>
  );
}
