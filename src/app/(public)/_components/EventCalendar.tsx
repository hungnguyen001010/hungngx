import CarouselEvent from '@/components/client/pages/home/carousel-event';
import { formatDate } from '@/lib/dayutils';
import { getEvents } from '@/modules/events/get-event';
import React from 'react';
const EventCalendar = async () => {
  const events = await getEvents();
  console.log('events', events);

  return (
    <CarouselEvent events={events} />
  );
};

export default EventCalendar;
