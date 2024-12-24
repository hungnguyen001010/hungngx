'use client';

import LinkHref from "@/components/LinkHref";
import { ChevronRightIcon } from "@heroicons/react/16/solid";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/outline";
import { Typography } from "antd";
import { Link } from "react-router-dom";

const comments = [
	{
		dateTime: '2 giờ trước',
		content: `Bạn đã nỗ lực, phấn đấu không ngừng để có được công việc như mong muốn. Nhưng khi mọi thứ trong tầm tay, 
				bạn có rơi vào suy nghĩ: “Liệu mình có thực sự thấy hạnh phúc với công việc này không? Và bước tiếp theo trong sự nghiệp của mình sẽ là gì?`,
		rootPostUrl: 'https://www.google.com',
		repliedUser: 'Nguyen Dung',
	},
	{
		dateTime: '08:00 12/12/2024',
		content: `Bạn đã nỗ lực, phấn đấu không ngừng để có được công việc như mong muốn. 
				Nhưng khi mọi thứ trong tầm tay, bạn có rơi vào suy nghĩ: “Liệu mình có thực sự thấy hạnh phúc với công việc này không? Và bước tiếp theo trong sự nghiệp của mình sẽ là gì?”`,
		rootPostUrl: 'https://www.google.com',
		repliedUser: 'Nguyen Dung',
	}
]
const CommentActivity = () => {
	return (
		<div className="flex flex-col gap-4 ml-6 mr-6">
			<Typography.Text className="text-primary text-lg font-bold">Hoạt động bình luận</Typography.Text>
			<div>
				{comments.map((comment, index) => (
					<div key={index} className="flex flex-col w-[80%] gap-1 mb-6">
						<Typography.Text className="text-gray-400">{comment.dateTime}</Typography.Text>
						<div className="flex row ">
							<ArrowTurnDownRightIcon className="w-5 h-5 text-gray-400" />
							<Typography.Text className="text-gray-400">Trả lời {comment.repliedUser}</Typography.Text>
						</div>
						<div>
							<Typography.Text>{comment.content}</Typography.Text>
						</div>
						<div className="flex flex-row text-blue-600 gap-2">
							<a href={comment.rootPostUrl}>Xem bài viết</a>
							<ChevronRightIcon className="w-5 h-5" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default CommentActivity;