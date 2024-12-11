'use client';

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import ButtonPlayIcon from '../../common/button-play-icon';
import { Modal } from 'antd';
import { formatDate } from '@/lib/dayutils';
import { useAuth } from '@/providers/auth';

const EventCalendarItem = ({ event }) => {
  const { isMobile } = useAuth();

  return (
    <a
      className="flex-shrink-0 bg-white overflow-hidden cursor-pointer group-event group-event-wight"
      // onClick={() => { window.open("/" + event.slug, '_self') }}
      // href={'/events/' + event.slug}
    >
      <img
        src={"https://vrviet.vn" + event.image.url}
        alt={event.title}
        className="object-cover img-event group-event-wight rounded-xl"
        onClick={() => { window.open("/events/" + event.slug, '_self') }}
      />
      <div className="" onClick={() => { window.open("/organization/" + event.authors[0].id, '_self') }}>
        <h3 className="font-inter-body text-multi-line group-event-wight text-event">{event.title}</h3>
        <div className="text-sm text-gray-500 flex items-center gap-2">
          <img
            src={"https://vrviet.vn" + event.authors[0].photo.url}
            alt={event.authors[0].firstName}
            className="w-6 h-6 rounded-full"
          />
          <div className={`flex items-center gap-event ${isMobile ? 'flex-direction: column' : ''} `}>
            <span className='font-inter-body-caption cinfo sm-basis-full'>{event.authors[0].firstName}</span>
            <span className='cicon sm-hidden'>•</span>
            <span className='font-inter-body-caption font sm-basis-full'>{formatDate(event.publishedOn)}</span>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function CarouselEvent({ events }) {
  const { isMobile } = useAuth();

  return (
    <section className="section-container container mx-auto">
      <h2 className="font-merr-title color-title text-2xl font-bold mb-4">Event Calendar</h2>
      <div className="w-full">
        <Swiper
          modules={[Navigation]}
          navigation={isMobile ? false : true}
          loop={false}
          spaceBetween={isMobile ? 18 : 16}
          slidesPerView={4}
        >
          {events.map((event, idx) => (
            <SwiperSlide key={idx} className='group-event-wight'>
              <EventCalendarItem event={event} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}