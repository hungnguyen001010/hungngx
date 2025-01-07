'use client';

import { useState } from 'react';
import { Avatar, Tooltip, Input, Button, List } from 'antd';
import { Comment } from '@ant-design/compatible';
import { LikeOutlined } from '@ant-design/icons';
import moment from 'moment';

const { TextArea } = Input;
interface IComment {
  author: string;
  avatar: string;
  content: string;
  datetime: any;
}

const CommentEventSection = () => {
  const [comments, setComments] = useState([
    {
      author: 'Nguyễn Kiều Cẩm Thơ',
      avatar: 'https://joeschmoe.io/api/v1/random',
      content:
        'Donec sed sed feugiat sit. Enim, urna euismod magna enim. Sit cras eget id sagittis consequat at.',
      datetime: moment().subtract(1, 'hours').fromNow(),
      replies: [
        {
          author: 'Lương Xuân Thành',
          avatar: 'https://joeschmoe.io/api/v1/random',
          content:
            '@Nguyễn Kiều Cẩm Thơ Donec sed sed feugiat sit. Enim, urna euismod magna enim. Sit cras eget id sagittis consequat at.',
          datetime: moment().subtract(15, 'minutes').fromNow(),
        },
      ],
    },
    {
      author: 'Nguyễn Mạnh Hùng',
      avatar: 'https://joeschmoe.io/api/v1/random',
      content:
        'Donec sed sed feugiat sit. Enim, urna euismod magna enim. Sit cras eget id sagittis consequat at.',
      datetime: moment().subtract(3, 'hours').fromNow(),
    },
    {
      author: 'Nguyễn Hữu Thành',
      avatar: 'https://joeschmoe.io/api/v1/random',
      content:
        'Donec sed sed feugiat sit. Enim, urna euismod magna enim. Sit cras eget id sagittis consequat at.',
      datetime: moment().subtract(7, 'hours').fromNow(),
    },
  ]);

  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([
        ...comments,
        {
          author: 'Anonymous User',
          avatar: 'https://joeschmoe.io/api/v1/random',
          content: newComment,
          datetime: moment().fromNow(),
        },
      ]);
      setNewComment('');
    }
  };

  const renderReplies = (replies: IComment[]) =>
    replies?.map((reply, index) => (
      <Comment
        key={index}
        author={<a>{reply.author}</a>}
        avatar={<Avatar src={reply.avatar} alt={reply.author} />}
        content={reply.content}
        datetime={
          <Tooltip title={moment().format('YYYY-MM-DD HH:mm:ss')}>
            {reply.datetime}
          </Tooltip>
        }
      />
    ));

  return (
    <div>
      {/* Comment Input */}
      <TextArea
        rows={4}
        placeholder="Chia sẻ ý kiến của bạn..."
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        style={{ marginBottom: '16px' }}
      />
      <Button type="primary" onClick={handleAddComment}>
        {"Thêm bình luận"}
      </Button>

      {/* Comments List */}
      <List
        className="comment-list"
        header={`${comments.length} bình luận`}
        itemLayout="horizontal"
        dataSource={comments}
        renderItem={(comment) => (
          <Comment
            author={<a>{comment.author}</a>}
            avatar={<Avatar src={comment.avatar} alt={comment.author} />}
            content={comment.content}
            datetime={
              <Tooltip title={moment().format('YYYY-MM-DD HH:mm:ss')}>
                {comment.datetime}
              </Tooltip>
            }
            actions={[
              <span key="like">
                <LikeOutlined /> Thích
              </span>,
              <span key="reply">Trả lời</span>,
            ]}
          >
            {renderReplies(comment.replies as IComment[])}
          </Comment>
        )}
      />
    </div>
  );
};

export default CommentEventSection;
