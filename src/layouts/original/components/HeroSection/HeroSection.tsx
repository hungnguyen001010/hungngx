import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import './herosection.scss';

const HeroSection = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const images = [
    {
      image:
        'https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg',
      text: 'Hàng nghìn người tham quan triển lãm tương tác cột cờ Hà Nội',
    },
    {
      image:
        'https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg',
      text: 'Khám phá vẻ đẹp thiên nhiên của Quảng Bình',
    },
    {
      image:
        'https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg',
      text: 'Du lịch Quảng Bình vươn ra thế giới',
    },
  ];

  return (
    <section className="relative h-screen w-full max-h-[51rem]">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="relative">
            <img
              src={image.image}
              alt={`Slide ${index}`}
              className="w-full h-[51rem] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white text-center py-4">
              <h2 className="text-lg md:text-2xl font-semibold">
                {image.text}
              </h2>
            </div>
          </div>
        ))}
      </Slider>
      <div className="absolute top-1/2 transform -translate-y-1/2 left-4 z-10">
        <ChevronLeftIcon
          className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
          onClick={() =>
            (document.querySelector('.slick-prev') as HTMLElement)?.click()
          }
        />
      </div>
      <div className="absolute top-1/2 transform -translate-y-1/2 right-4 z-10">
        <ChevronRightIcon
          className="w-14 h-14 text-white rounded-full p-2 cursor-pointer"
          onClick={() =>
            (document.querySelector('.slick-next') as HTMLElement)?.click()
          }
        />
      </div>
    </section>
  );
};

export default HeroSection;
