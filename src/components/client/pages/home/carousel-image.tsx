'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useAuth } from '@/providers/auth';

function Item({ item }) {
  const { isMobile } = useAuth();

  return (
    <div style={{ height: isMobile ? '656px' : '960px', position: 'relative' }}>
      <img src={item.url} alt={item.url} width={'100%'} height={isMobile ? '656px' : '960px'} style={{ height: isMobile ? '656px' : '960px' }} />
      <div className='w-full h-full flex-justify-center items-end' style={{
        position: 'absolute',
        top: 0,
        left: 0
      }}><h2 className={`font-merr-slice text-white max-w-[300px] text-center ${isMobile ? 'max-w-[300px]' : 'max-w-[600px]'}`}>{item.name}</h2></div>
    </div >
  );
}

export default function CarouselImage() {
  const items = [
    {
      name: 'Hoa sữa nồng nàn trong hương Thu Hà Nội',
      url: 'https://www.vietnam.vn/wp-content/uploads/2024/10/1-3-1.jpeg',
    },
    {
      name: 'Người phụ nữ Mỹ với tình yêu bất tận dành cho nghệ thuật Việt Nam',
      url: 'https://www.vietnam.vn/wp-content/uploads/2024/10/Anh-man-hinh-2024-10-10-luc-153819-1920x1138.png',
    },
    {
      name: 'Random Name #1',
      url: 'https://www.vietnam.vn/wp-content/uploads/2024/10/w-cau-dong-tru-12778.jpg',
    },
  ];

  const { isMobile } = useAuth();

  return (
    <div className='w-full' style={{ height: isMobile ? '700px' : '960px' }}>
      <div className="img-carousel" style={{ height: '960px' }}>
        <Swiper
          modules={[Navigation]}
          navigation
          loop={true}
          spaceBetween={10}
          slidesPerView={1}
        >
          {items.map((item, idx) => (
            <SwiperSlide key={idx}>
              <Item item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
