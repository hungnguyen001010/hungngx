import React from 'react';

const events = [
  {
    image: '../assets/images/tuanlevanhoa.png',
    title: 'Tuần Văn hóa, Thể thao và Du lịch kỷ niệm 525 năm thành...',
    description: 'Tuần Văn hóa, Thể thao và Du lịch kỷ niệm 525 năm thành...',
    partner: 'Báo Nhân Dân',
    partnerLogo: 'https://tinyurl.com/baonhandanlg',
    time: '2 hours ago',
  },
  {
    image: '../assets/images/duaxedap.png',
    title: 'Giải đua xe đạp quốc tế “Một đường đua - hai quốc gia” H... ',
    description: 'Event description',
    partner: 'Báo Nhân Dân',
    partnerLogo: 'https://tinyurl.com/baonhandanlg',
    time: '3 hours ago',
  },
  {
    image: '../assets/images/bongchuyen.png',
    title: 'Khai mạc Giải vô địch bóng chuyền U23 quốc gia năm ....',
    description: 'Event description',
    partner: 'Báo Nhân Dân',
    partnerLogo: 'https://tinyurl.com/baonhandanlg',
    time: '5 hours ago',
  },
  {
    image: '../assets/images/trienlammythuat.png',
    title: 'Triển lãm Mỹ thuật 2024',
    description: 'Event description',
    partner: 'Báo Nhân Dân',
    partnerLogo: 'https://tinyurl.com/baonhandanlg',
    time: '1 day ago',
  },
  {
    image: 'https://www.vietnam.vn/wp-content/uploads/2024/07/hhh-2.jpg',
    title: 'Giải vô địch Karate trẻ toàn quốc năm 2024',
    description: 'Event description',
    partner: 'Báo Nhân Dân',
    partnerLogo: 'https://tinyurl.com/baonhandanlg',
    time: '1 day ago',
  },
  {
    image: 'https://www.vietnam.vn/wp-content/uploads/2024/07/hhh-16.jpg',
    title:
      'Kỷ niệm 20 năm ngày thành lập huyện đảo Cồn Cỏ (01/10/2004-01/10/2024)',
    description: 'Event description',
    partner: 'Báo Nhân Dân',
    partnerLogo: 'https://tinyurl.com/baonhandanlg',
    time: '1 day ago',
  },
];

const EventCalendar = () => {
  return (
    <section className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Event Calendar</h2>
      <div className="flex space-x-4 overflow-x-scroll">
        {events.map((event, index) => (
          <div
            key={index}
            className="w-60 flex-shrink-0 bg-white shadow rounded-xl overflow-hidden"
          >
            <img
              src={event.image}
              alt={event.title}
              className="h-96 w-72 r object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{event.title}</h3>
              <p className="text-sm text-gray-500 flex items-center">
                <img
                  src={event.partnerLogo}
                  alt={event.partner}
                  className="w-6 h-6 rounded-full mr-2"
                />
                <span className="flex items-center">
                  {event.partner} • {event.time}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventCalendar;
