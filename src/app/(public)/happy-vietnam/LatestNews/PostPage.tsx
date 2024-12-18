'use client';

import React, { useState } from 'react';
import { Layout, Card, Row, Col, Avatar, Typography, Button } from 'antd';
import {
  LikeOutlined,
  CommentOutlined,
  ShareAltOutlined,
} from '@ant-design/icons';

const { Header, Content } = Layout;
const { Title, Paragraph, Text, Link } = Typography;
const { Meta } = Card;
interface IPostPage {
  contentClassName?: string;
  commentCount?: number;
}

const post = {
  author: 'Duong Giang',
  date: '14/10/2024',
  image: 'https://tinyurl.com/thutuongvanhoa', // Replace with actual image URL
  postContent: {
    postCode: '593336',
    contestEntry: 'THỦ TƯỚNG LUXEMBOURG VỚI VĂN HÓA VÀ CON NGƯỜI HÀ NỘI',
    location: 'Hà Nội',
    executer: 'Cá nhân',
    brief:
      'Trong chuyến thăm chính thức Việt Nam, Thủ tướng Đại công quốc Luxembourg Xavier Bettel đã đến thăm, tìm hiểu văn hóa, kiến trúc, mỹ thuật, điêu khắc và hội họa và thưởng thức ẩm thực của Hà Nội. Thủ tướng Đại công quốc Luxembourg Xavier Bettel rất hào hứng với một tác phẩm điêu khắc tại một phòng trưng bày trên phố Hàng Bông-Hà Nội.',
    thumnailUrl: 'https://tinyurl.com/happyvn-contest', // Replace with actual image URL
    hasTag: '#HappyVietnam2024',
  },
  votes: 30,
  comments: 12,
  shares: 5,
};

const PostPage = (props: IPostPage) => {
  const [votes, setVotes] = useState(post.votes);
  const [liked, setLiked] = useState(false);
  const commentCount = props.commentCount ?? 0;

  const handleVoteClick = () => {
    if (liked) {
      setVotes(votes - 1);
    } else {
      setVotes(votes + 1);
    }
    setLiked(!liked);
  };

  return (
    <Content className={props.contentClassName ?? "p-4 w-[70%] m-auto"}>
      <Card hoverable>
        <div className="p-4">
          <Meta
            avatar={
              <Avatar
                src="https://cdn.vietnam.vn/wp-content/uploads/2024/03/boquocphong.png"
                className="h-[80%] w-12 rounded-full"
              />
            }
            title={
              <div>
                <Text className="font-bold">{post.author}</Text>
                <p className="font-normal">{post.date}</p>
              </div>
            }
          ></Meta>
        </div>
        <div className="relative">
          <img
            alt={post.postContent.contestEntry}
            src={post.image}
            className="w-full"
          />
        </div>
        <div className="p-4">
          <div className="mt-4">
            <Title level={5}>
              Mã bài dự thi:{' '}
              <Text className="font-normal">{post.postContent.postCode}</Text>
            </Title>
            <Title level={5}>
              Tác phẩm:{' '}
              <Text className="font-normal">
                {post.postContent.contestEntry}
              </Text>
            </Title>
            <Title level={5}>
              Chụp tại:{' '}
              <Text className="font-normal">{post.postContent.location}</Text>
            </Title>
            <Title level={5}>
              Đơn vị:{' '}
              <Text className="font-normal">{post.postContent.executer}</Text>
            </Title>
            <Title level={5}>
              Lời giới thiệu:{' '}
              <Text className="font-normal">{post.postContent.brief}</Text>
            </Title>
            <p>
              <Link href={post.postContent.thumnailUrl}>
                {post.postContent.thumnailUrl}
              </Link>
            </p>
            <Button className="bg-[#EFF6FF]">{post.postContent.hasTag}</Button>
          </div>
          <hr className='mt-4 mb-4'></hr>
          <Row justify="space-between" gutter={16}>
            <Col>
              <Button
                icon={<LikeOutlined style={{ color: liked ? '#142A6C' : 'inherit' }} />}
                type="text"
                onClick={handleVoteClick}>
                {votes} Vote
              </Button>
            </Col>
            <Col>
              <Button icon={<CommentOutlined />} type="text">
                {commentCount} Bình luận
              </Button>
            </Col>
            <Col>
              <Button icon={<ShareAltOutlined />} type="text">
                {post.shares} Chia sẻ
              </Button>
            </Col>
          </Row>
        </div>
      </Card>
    </Content>
  );
};

export default PostPage;
