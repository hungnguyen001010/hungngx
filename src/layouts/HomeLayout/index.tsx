import { Fragment } from 'react/jsx-runtime';

import EventCalendar from '../original/components/EventCalendar';
import NewsSection from '../original/components/NewsSection';
import HappyVietNameSection from './components/HappyVietNam';
import HomeVideoGallery from './components/HomeVideoGallery';
import Multimedia from './components/Multimedia';

export default function HomeLayout() {
  return (
    <Fragment>
      <EventCalendar />
      <NewsSection title="Tăng cường hợp tác song phương giữa Việt Nam với Mông Cổ, Ireland và Pháp" />
      <NewsSection title="Kỷ niệm 70 năm Ngày Giải phóng Thủ đô" />
      <NewsSection title="Figure" />
      <NewsSection title="Multimedia" />
      <NewsSection title="Destination" />
      {/* <HappyVietNameSection></HappyVietNameSection> */}
      <NewsSection title="Figure" />
      {/* <HomeVideoGallery></HomeVideoGallery> */}
      {/* <Multimedia></Multimedia> */}
    </Fragment>
  );
}
