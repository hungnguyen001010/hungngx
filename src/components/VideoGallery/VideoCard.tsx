'use client';

import React, { useState } from 'react';
import { Row, Col, Card, Modal, Typography } from 'antd';
import { PlayCircleOutlined } from '@ant-design/icons';

export interface IVideo {
  url: string;
  thumbnail: string;
  title: string;
  description: string;
}

export interface IVideoCardProps {
  videos: IVideo[];
  galleryStyle?: string;
  colSpan: number;
  cardStyle?: string;
}

const VideoCard = (props: IVideoCardProps) => {
  const { videos, galleryStyle, colSpan, cardStyle } = props;
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<IVideo | null>(null);

  console.log('videos', videos);

  const showModal = (video: IVideo) => {
    setCurrentVideo(video);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setCurrentVideo(null);
  };

  return (
    <>
      <Row gutter={[16, 16]} className={galleryStyle}>
        {videos.map((video, index) => (
          <Col span={colSpan} key={index}>
            <Card
              hoverable
              cover={
                <div className={`relative ${cardStyle}`}>
                  <img
                    alt={video.title}
                    src={video.thumbnail}
                    onClick={() => showModal(video)}
                    className="cursor-pointer w-full h-full"
                  />
                  <PlayCircleOutlined
                    onClick={() => showModal(video)}
                    className="absolute inset-0 m-auto text-white text-6xl cursor-pointer flex justify-center"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  />

                  <div className="absolute bottom-0 w-full text-white text-xl font-bold bg-opacity-50 p-2">
                    {video.title}
                  </div>
                </div>
              }
              className="shadow-lg bg-transparent"
              bodyStyle={{ padding: 0 }}
            ></Card>
          </Col>
        ))}
      </Row>
      <Modal
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width="80%"
      >
        {currentVideo && (
          <video controls className="w-full h-auto">
            <source src={currentVideo.url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </Modal>
    </>
  );
};

export default VideoCard;
