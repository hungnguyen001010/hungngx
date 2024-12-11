'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import ButtonPlayIcon from '../../common/button-play-icon';
import { Modal } from 'antd';

function CarouselVideoItem({ video }) {
  const [showModal, setShowModal] = useState<boolean>(false);

  return (
    <div
      className="video-slide"
      style={{
        backgroundImage: `url(${video.linkImage})`,
        width: "100%",
        height: "760px",
        backgroundRepeat: "round"
      }}
    >
      <Modal
        open={showModal}
        onCancel={() => {
          setShowModal(false);
        }}
        footer=""
        bodyStyle={{
          margin: 0,
          padding: 0,
        }}
        style={{
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          height: '100vh',
          width: '100vw',
        }}
        width={'100vw'}
        height={'100vh'}
        title={""}
      >
        <video controls preload="none" poster={video.linkImage} style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}>
          <source src={video.linkVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </Modal>
      <div
        onClick={() => setShowModal(true)}
        className='cursor-pointer'
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%"
        }}
      ><ButtonPlayIcon /></div>
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "740px",
        color: "#FFFFFF",
        fontSize: "23px",
        fontWeight: "700",
        lineHeight: "35px"
      }}
      >{video.title}</div>
    </div>
  )
}

export default function CarouselVideo() {
  const postVideos = [
    {
      id: 1,
      title: "Những bó hoa đẹp mắt, ngon miệng mới lạ được săn lùng dịp 20/10",
      linkImage: "https://media.techcity.cloud/video.vietnam.vn/upload/photos/2024/10/14cdc80ba5e5416575c5a30b8f89d97c7498ec61kJXQYaaOTORQtcaxaTMM.video_thumb_8453_11.jpeg",
      linkVideo: "https://media.techcity.cloud/video.vietnam.vn/upload/videos/2024/10/xsA8jVg5dLSciorEHGBg_20_211ba0f61fefaa3ee3e55aa8b63b4054_video_720p_converted.mp4"
    },
    {
      id: 2,
      title: "Người phụ nữ Mỹ với tình yêu bất tận dành cho nghệ thuật Việt Nam",
      linkVideo: "https://media.techcity.cloud/video.vietnam.vn/upload/videos/2024/10/uVrTQUZIAklRO4FY5Ddu_20_8630f8df9d0ec92ccb84ed836d58ef62_video_1080p_converted.mp4",
      linkImage: "https://www.vietnam.vn/wp-content/uploads/2024/10/Anh-man-hinh-2024-10-10-luc-153819-1920x1138.png",
    },

    {
      id: 3,
      title: "Random Name #1",
      linkImage: "https://www.vietnam.vn/wp-content/uploads/2024/10/w-cau-dong-tru-12778.jpg",
      linkVideo: "https://media.techcity.cloud/video.vietnam.vn/upload/videos/2024/10/n1bmZEPNKBp3MOYtqbp8_19_9556fefb4c2b32c701069fc95f384cba_video_1080p_converted.mp4",
    },
  ]

  return (
    <div className='w-full section-full mt-[24px]'>
      <div style={{
        color: "#142A6C",
        fontWeight: 700,
        fontSize: "19px",
        marginBottom: "20px",
        lineHeight: "29px",
      }}>Multimedia</div>
      <div className="video-carousel" style={{ height: '760px' }}>
        <Swiper
          modules={[Navigation]}
          navigation
          loop={true}
          spaceBetween={10}
          slidesPerView={1}
        >
          {postVideos.map((video) => (
            <SwiperSlide key={video.id}>
              <CarouselVideoItem video={video} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}