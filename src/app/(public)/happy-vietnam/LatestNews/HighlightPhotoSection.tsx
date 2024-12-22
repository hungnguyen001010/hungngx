'use client';

import React from 'react';
import { Layout, Menu, Row, Col, Card, Button, Typography } from 'antd';
import { Link } from 'react-router-dom';
import { IHpvnEvent } from '@/models/hpvn';
import { getLinkHpvnEnry, getLinkHpvnVote, getS3URL } from '@/utils/url-utils';
import { popupLoginSubmission } from '@/action/popupLoginSlice';
import { useAppDispatch } from '@/store/store';
import { useAuth } from '@/providers/auth';
import { useRouter } from 'next/navigation'

const { Header, Content } = Layout;
const { Title } = Typography;
const { Meta } = Card;


const images = [
  {
    title: 'Giải Nhất',
    description: 'People interacting with a tree and a traditional house',
    src: 'https://happy.vietnam.vn/wp-content/uploads/2024/12/happyvietnam.webp', // Replace with actual image URL
  },
  {
    title: 'Giải Nhì',
    description: 'Terraced fields',
    src: 'https://happy.vietnam.vn/wp-content/uploads/2024/09/Manh-ghep-cuoc-song-900x599.jpg?v=1731562914', // Replace with actual image URL
  },
  {
    title: 'Giải Ba',
    description: 'Large event or performance',
    src: 'https://www.vietnam.vn/wp-content/uploads/2024/09/Uoc-mo-co-that_1-scaled.jpg', // Replace with actual image URL
  },
  {
    title: '',
    description: 'Landscape scene',
    src: 'https://happy.vietnam.vn/wp-content/uploads/2024/12/happyvietnam.webp', // Replace with actual image URL
  },
  {
    title: '',
    description: 'Cultural scene',
    src: 'https://happy.vietnam.vn/wp-content/uploads/2024/09/Manh-ghep-cuoc-song-900x599.jpg?v=1731562914', // Replace with actual image URL
  },
  {
    title: '',
    description: 'Another cultural scene',
    src: 'https://www.vietnam.vn/wp-content/uploads/2024/09/Uoc-mo-co-that_1-scaled.jpg', // Replace with actual image URL
  },
];


// Section: Ảnh nổi bật 2024
const HighlightPhotosSection = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
  const dispatch = useAppDispatch();
  const { profile } = useAuth();
  const router = useRouter();

  // dispatch(popupLoginSubmission({ open: false, link: "" }));
  const handleVote = () => {
    if (profile && profile.displayName) {
      router.push('/happy-vietnam/vote')
    } else {
      const linkHappyVote = getLinkHpvnVote();
      dispatch(popupLoginSubmission({ open: true, link: linkHappyVote }))
    }

  }

  const handleJoin = () => {
    if (profile && profile.displayName) {
      router.push(`/happy-vietnam/contest-entry/photo-contest`)
    } else {
      const linkHappyVote = getLinkHpvnEnry("photo-contest");
      dispatch(popupLoginSubmission({ open: true, link: linkHappyVote }))
    }
  }


  return (
    <Layout>
      <Content className="p-5">
        <Title level={2} style={{ color: '#142a6c ' }}>
          Ảnh nổi bật {happyEvent.name}
        </Title>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <Card
              hoverable
              cover={<img alt="Giải Nhất" src={images[0].src} />}
              className="shadow-lg bg-transparent"
              bodyStyle={{ padding: 0 }}
            >
              <Button className="absolute top-0 m-5 text-primary text-xl bg-opacity-50 p-2 bg-white">
                {images[0].title}
              </Button>
            </Card>
          </Col>
        </Row>
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Card
              hoverable
              cover={<img alt="Giải Nhì" src={images[1].src} />}
              className="shadow-lg bg-transparent"
              bodyStyle={{ padding: 0 }}
            >
              <Button className="absolute top-0 m-5 ml-1 text-primary text-xl bg-opacity-50 p-2 bg-white">
                {images[1].title}
              </Button>
            </Card>
          </Col>
          <Col span={12}>
            <Row gutter={[16, 16]}>
              {images.slice(2).map((image, index) => (
                <Col span={12} key={index}>
                  <Card
                    hoverable
                    cover={<img alt={image.title} src={image.src} />}
                    className="shadow-lg bg-transparent"
                    bodyStyle={{ padding: 0 }}
                  >
                    {image.title && (
                      <Button className="absolute top-0 m-5 text-primary text-xl bg-opacity-50 p-2 bg-white">
                        {image.title}
                      </Button>
                    )}
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        {happyEvent.running
          &&
          <div className="flex justify-center mt-4 gap-4">
            <Button color="primary" variant="filled" onClick={handleVote}>
              Bình chọn
            </Button>
            <Button type="primary" onClick={handleJoin}>Tham gia thi ảnh</Button>
          </div>
        }
      </Content>
    </Layout>
  );
};

export default HighlightPhotosSection;
