"use client";

import { useNavigate } from 'react-router-dom';
import { IPost } from '@/models/post';
import { formatDate } from '@/utils/dayutils';

export interface IPostInfoProps {
	title: string;
	postItems: IPost[];
	titleStyle?: string;
	isDisplayDestination?: boolean;
}

const PostInfo = (props: IPostInfoProps) => {
	const { postItems, title, titleStyle, isDisplayDestination = false } = props;
	const navigate = useNavigate();

	const handlePostClick = (slug: string) => () => {
		navigate(`/page/${slug}`);
	};

	const handleAuthorClick = (slug: string) => () => {
		navigate(`/author/${slug}`);
	};

	return (
		<section className="container mx-auto p-8">
			<h3 className={titleStyle ? titleStyle : "text-2xl font-semibold mb-4"}>{title}</h3>
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
				{postItems.map((item, index) => (
					<div
						key={index}
						className="bg-white rounded overflow-hidden cursor-pointer"
					>
						<img
							src={item.thumbUrl ?? '../../assets/images/tongbithu.png'}
							alt={item.title}
							className="max-h-80 min-h-52 w-full object-cover rounded-lg"
							onClick={handlePostClick(item.slug)}
						/>
						{isDisplayDestination &&
							<button type="button" className="bg-blue-50 text-primary px-4 my-2 py-2 rounded-lg">
								{item.destination}
							</button>}
						<div className="py-4">
							<h3 className="text-lg font-semibold" onClick={handlePostClick(item.slug)}>{item.title}</h3>
							<div className="text-sm text-gray-500 flex items-center gap-2">
								<img
									src={item.author?.avatarUrl}
									alt={item.author?.displayName}
									className="w-6 h-6 rounded-full mr-2"
									onClick={handleAuthorClick(item.author?.userName)}
								/>
								<span className='finter-caption text-gray-900' onClick={handleAuthorClick(item.author?.userName)}>{item.author?.displayName}</span>
								<span className='finter-caption text-gray-500'>•</span>
								<span className='finter-caption text-gray-500'>{formatDate(item.tsPublished)}</span>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default PostInfo;
