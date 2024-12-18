'use client';

import { Form } from 'antd';
import ContestEntryLayout from '@/layouts/ContestEntry';
import UploadVideo from './UploadVideo';

const VideoContestForm = () => {

	return (
		<ContestEntryLayout title={'Dự thi video Happy Vietnam 2024'} imgLabel='Tiêu đề video' locationLabel='Địa điểm của video'>
			<Form.Item
				name="video"
				label="Video dự thi"
				valuePropName="fileList"
				getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
			>
				<UploadVideo></UploadVideo>
			</Form.Item>
		</ContestEntryLayout>
	);
};

export default VideoContestForm;
