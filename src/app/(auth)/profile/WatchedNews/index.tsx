import React from 'react';
import { IPost } from '@/models/post';
import ListCard from '@/components/ListCard';

const WatchedNews = ({ posts }: { posts: IPost[] }) => {
	return (
		<ListCard posts={posts} listTitle='Tin đã xem' />
	);
};

export default WatchedNews;
