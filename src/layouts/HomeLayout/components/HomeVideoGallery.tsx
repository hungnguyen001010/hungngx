// import { IVideoCardProps } from '../../../components/VideoGallery/VideoCard';
// import VideoGallery, {
//   IVideoGalleryProps,
// } from '../../../components/VideoGallery/VideoGallery';

import React from "react";

const videos = [
  {
    url: 'https://tinyurl.com/veqnvideo',
    thumbnail: 'https://tinyurl.com/hanoiimg', // Add a thumbnail for the video
    title: 'Hà nội mùa vắng  những cơn mưa',
    description: 'Description for video 1',
  },
  {
    url: 'https://tinyurl.com/duongsatvn',
    thumbnail: 'https://tinyurl.com/honsonkg', // Add a thumbnail for the video
    title: 'Đường sắt Việt Nam',
    description: 'Description for video 2',
  },
  {
    url: ' https://tinyurl.com/phuquocvideo ',
    thumbnail: 'https://tinyurl.com/pquocimg', // Add a thumbnail for the video
    title: 'Phúc Quốc hòn đảo ngọc',
    description: 'Description for video 3',
  },
  {
    url: 'https://tinyurl.com/giangsinhvn',
    thumbnail: 'https://tinyurl.com/thiennhienvn', // Add a thumbnail for the video
    title: 'Việt Nam tươi đẹp',
    description: 'Description for video 4',
  },
  // Add more video objects as needed
];

const HomeVideoGallery = () => {
  // const featuredVideoCard = {
  //   videos: [videos[0]],
  //   colSpan: 24,
  //   galleryStyle: '',
  //   cardStyle: '',
  // } as IVideoCardProps;

  // const bottomGalleryVideoCard = {
  //   videos: videos.slice(1),
  //   colSpan: 8,
  //   galleryStyle: 'mt-5',
  //   cardStyle: 'h-32',
  // } as IVideoCardProps;

  // const videoGalleryProps = {
  //   featuredVideoCard,
  //   bottomGalleryVideoCard,
  //   className: 'p-5',
  // } as IVideoGalleryProps;

  // return <VideoGallery {...videoGalleryProps} />;
  return <React.Fragment></React.Fragment>
};

export default HomeVideoGallery;
