'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useAuth } from '@/providers/auth';

function RateIcon() {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_1610_7971)">
        <path
          d="M11.049 2.92664C11.3483 2.00537 12.6517 2.00538 12.951 2.92664L14.4699 7.60055C14.6038 8.01254 14.9877 8.29148 15.4209 8.29149L20.3354 8.29168C21.3041 8.29172 21.7068 9.53127 20.9232 10.1007L16.9474 12.9895C16.5969 13.2441 16.4503 13.6955 16.5841 14.1075L18.1026 18.7815C18.4019 19.7028 17.3475 20.4689 16.5638 19.8995L12.5878 17.011C12.2373 16.7564 11.7627 16.7564 11.4122 17.011L7.43622 19.8995C6.65252 20.4689 5.5981 19.7028 5.8974 18.7815L7.41589 14.1075C7.54974 13.6955 7.40309 13.2441 7.05263 12.9895L3.07683 10.1007C2.29317 9.53127 2.69592 8.29172 3.66461 8.29168L8.57911 8.29149C9.01231 8.29148 9.39623 8.01254 9.53011 7.60055L11.049 2.92664Z"
          stroke="white"
          strokeWidth={2}
        />
      </g>
      <defs>
        <clipPath id="clip0_1610_7971">
          <rect width={24} height={24} fill="white" />
        </clipPath>
      </defs>
    </svg>

  )
}

function BackItem() {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.5078 3.19329C14.368 3.05344 14.1898 2.9582 13.9958 2.91961C13.8019 2.88102 13.6008 2.90082 13.4181 2.97649C13.2354 3.05217 13.0792 3.18033 12.9693 3.34476C12.8595 3.5092 12.8008 3.70252 12.8008 3.90029V7.40029C9.92852 7.43009 7.18378 8.59113 5.16199 10.6316C3.14021 12.672 2.00441 15.4273 2.00098 18.2997V20.0995C2.00108 20.3142 2.0702 20.5231 2.19813 20.6954C2.32606 20.8677 2.50602 20.9943 2.71143 21.0565C2.80527 21.0852 2.90286 21.0997 3.00098 21.0995C3.16559 21.0995 3.32765 21.0588 3.47278 20.9812C3.61792 20.9035 3.74164 20.7912 3.83298 20.6542C7.65281 14.9247 11.3159 14.5156 12.8007 14.6347V18.2997C12.8008 18.4975 12.8594 18.6908 12.9693 18.8552C13.0792 19.0197 13.2353 19.1478 13.418 19.2235C13.6008 19.2992 13.8018 19.319 13.9958 19.2804C14.1897 19.2418 14.3679 19.1465 14.5077 19.0067L21.7079 11.8065C21.8008 11.7137 21.8745 11.6034 21.9248 11.4821C21.975 11.3608 22.0009 11.2308 22.0009 11.0995C22.0009 10.9682 21.975 10.8381 21.9248 10.7168C21.8745 10.5955 21.8008 10.4853 21.7079 10.3924L14.5078 3.19329Z"
        stroke="white"
        strokeWidth={2}
      />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.00039 7.2C9.32587 7.2 10.4004 6.12548 10.4004 4.8C10.4004 3.47452 9.32587 2.4 8.00039 2.4C6.67491 2.4 5.60039 3.47452 5.60039 4.8C5.60039 6.12548 6.67491 7.2 8.00039 7.2Z"
        fill="#D1D5DB"
      />
      <path
        d="M2.40039 14.4C2.40039 11.3072 4.9076 8.8 8.00039 8.8C11.0932 8.8 13.6004 11.3072 13.6004 14.4H2.40039Z"
        fill="#D1D5DB"
      />
    </svg>

  )
}

function Item({ item }: { item: any }) {
  const { isMobile } = useAuth();

  return (
    <div style={{ height: isMobile ? '656px' : '960px', position: 'relative' }}>
      <img src={item.url} alt={item.url} width={'100%'} height={isMobile ? '656px' : '960px'} style={{ height: isMobile ? '656px' : '960px' }} />
      <div className='w-full h-full flex-justify-center items-end' style={{
        position: 'absolute',
        top: 0,
        left: 0
      }}>
        <div className='flex flex-col gap-3'>
          <div className='flex flex-justify-center gap-4'>
            <RateIcon />
            <BackItem />
          </div>
          <div className='flex flex-col flex-items-center gap-1'>
            <h2 className={`font-merr-slice text-white max-w-[300px] max-h-[130px] text-multi-line text-center ${isMobile ? 'max-w-[300px]' : 'max-w-[600px]'}`}
              style={{
                WebkitLineClamp: 4,
              }}
            >{item.name}</h2>
            <p className='text-[#6EE7B7]'>Đang diễn ra</p>
            <p className='font-inter-body-2 text-[#D1D5DB]'>Thành phố Hồ Chí Minh</p>
          </div>
          <div className="text-sm text-gray-500 flex-center mb-4 gap-2">
            <img
              src={"https://vrviet.vn/media/download.png"}
              alt={""}
              className="w-6 h-6 rounded-full"
            />
            <div className={`flex-center gap-event ${isMobile ? 'flex-direction: column' : ''} `}>
              <span className='font-inter-body-2 text-[#D1D5DB] sm-basis-full'>Nông nghiệp Việt Nam</span>
              <span className='sm-hidden text-[#D9D9D9]'>•</span>
              <span className='font-inter-body-2 font sm-basis-full text-[#D1D5DB] flex gap-1'>
                <UserIcon />
                <div>756 người quan tâm</div>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}

export default function CarouselHomeEvent() {
  const items = [
    {
      name: '70 năm Ngày giải phóng Thủ đô: Đi tìm dấu tích 5 cửa ô lịch sử của Hà Nội',
      url: 'https://cdn.vietnam.vn/wp-content/uploads/2024/12/307174817-192089496555314-3083091698311674979-n-55633.jpg',
    },
    {
      name: 'Người phụ nữ Mỹ với tình yêu bất tận dành cho nghệ thuật Việt Nam',
      url: 'https://www.vietnam.vn/wp-content/uploads/2024/10/Anh-man-hinh-2024-10-10-luc-153819-1920x1138.png',
    },
    {
      name: 'Tổ chức các hoạt động Tuần văn hoá, thể thao và du lịch Thái Nguyên năm 2024',
      url: 'https://vrviet.vn/media/2-3.jpg',
    },
  ];

  const { isMobile } = useAuth();

  return (
    <div className='w-full' style={{ height: isMobile ? '656px' : '960px' }}>
      <div className="img-carousel" style={{ height: isMobile ? '656px' : '960px' }}>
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
