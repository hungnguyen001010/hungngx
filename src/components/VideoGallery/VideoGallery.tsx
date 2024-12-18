import React from 'react';
import { Row, Col } from 'antd';
import VideoCard, { IVideoCardProps } from './VideoCard'; // Adjust the import path as necessary

export interface IVideoGalleryProps {
  featuredVideoCard: IVideoCardProps;
  bottomGalleryVideoCard: IVideoCardProps;
  galleryStyle?: string;
}
const VideoGallery = (props: IVideoGalleryProps) => {
  const { featuredVideoCard, bottomGalleryVideoCard, galleryStyle } = props;
  return (
    <div className={galleryStyle}>
      <VideoCard {...featuredVideoCard} />
      <VideoCard {...bottomGalleryVideoCard} />
    </div>
  );
};

export default VideoGallery;
