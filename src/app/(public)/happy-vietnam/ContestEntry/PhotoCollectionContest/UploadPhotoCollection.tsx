import React, { useEffect, useState } from 'react';
import { Upload, message, Button, Row, Col } from 'antd';
import UploadImageIcon from '@/components/Icons/UploadImageIcon';
import { CloseCircleOutlined } from '@ant-design/icons';
import { postUploadResource } from '@/modules/hpvn/post-image-client';

const { Dragger } = Upload;

interface IUploadPhotoCollectionProps {
	resetPhotoCollection: boolean;
}

const UploadPhotoCollection: React.FC<IUploadPhotoCollectionProps> = ({ resetPhotoCollection }) => {
	const [imageUrls, setImageUrls] = useState<(string | null)[]>(Array(16).fill(null));

	useEffect(() => {
		if (resetPhotoCollection) {
			setImageUrls(Array(16).fill(null));
		}
	}, [resetPhotoCollection]);

	const handleUpload = async (file: File, index: number) => {
		try {
			const response = await postUploadResource(file, 'image');
			const imageUrl = response?.data.resource?.signedUrl; // Assuming the server returns the URL of the uploaded image
			const newImageUrls = [...imageUrls];
			newImageUrls[index] = imageUrl;
			setImageUrls(newImageUrls);
			message.success(`${file.name} file uploaded successfully.`);
		} catch (error) {
			message.error(`${file.name} file upload failed.`);
		}
	};

	const handleRemoveImage = (index: number) => {
		const newImageUrls = [...imageUrls];
		newImageUrls[index] = null;
		setImageUrls(newImageUrls);
		message.success('Image removed successfully.');
	};

	const renderUploadItem = (label: string, index: number) => (
		<Col span={4} key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
			{imageUrls[index] ? (
				<div style={{ position: 'relative' }}>
					<img src={imageUrls[index] as string} alt="Uploaded" style={{ width: '100%', height: 'auto' }} />
					<CloseCircleOutlined
						onClick={() => handleRemoveImage(index)}
						style={{
							position: 'absolute',
							top: 20,
							right: 20,
							fontSize: '30px',
							color: 'white',
							background: 'none',
							borderRadius: '50%',
							cursor: 'pointer',
							zIndex: 10,
						}}
					/>
				</div>
			) : (
				<Dragger
					name="file"
					multiple={false}
					accept=".png,.jpg,.jpeg,.gif"
					maxCount={1}
					customRequest={async (options: any) => {
						const { file, onSuccess, onError } = options;
						try {
							await handleUpload(file, index);
							onSuccess(null, file);
						} catch (error) {
							onError(error);
						}
					}}
					beforeUpload={(file: File) => {
						const isImage = file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg' || file.type === 'image/gif';
						if (!isImage) {
							message.error('You can only upload PNG, JPG, JPEG, or GIF files!');
						}
						const isLt10M = file.size / 1024 / 1024 < 10;
						if (!isLt10M) {
							message.error('Image must be smaller than 10MB!');
						}
						return isImage && isLt10M;
					}}
					style={{ border: '1px dashed #d9d9d9', padding: 16 }}
				>
					<p className="flex flex-row justify-center">
						<UploadImageIcon />
					</p>
					<p className="ant-upload-text">
						<span style={{ color: '#1890ff', cursor: 'pointer' }}>{label}</span> hoặc kéo và thả
					</p>
					<p className="ant-upload-hint">PNG, JPG, GIF up to 10MB</p>
				</Dragger>
			)}
			<Button type="link" className='text-[#9CA3AF]'>+ Thêm mô tả</Button>
		</Col>
	);

	return (
		<div>
			<Row gutter={[16, 16]}>
				{renderUploadItem('Ảnh đại diện', 0)}
				{Array.from({ length: 15 }, (_, index) => renderUploadItem(`Ảnh ${index + 2}`, index + 1))}
			</Row>
		</div>
	);
};

export default UploadPhotoCollection;