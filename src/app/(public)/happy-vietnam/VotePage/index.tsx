'use client';

import React from 'react';
import { Input, Select, Button, Radio, SelectProps } from 'antd';
import { SearchOutlined, FilterOutlined, CheckOutlined, ArrowUpOutlined } from '@ant-design/icons';
import Title from 'antd/es/typography/Title';
import PostPage from '../LatestNews/PostPage';
import { BarsArrowDownIcon, BarsArrowUpIcon } from '@heroicons/react/24/outline';

const { Option } = Select;
const locationOptions = [
	{ value: 'allLocation', label: 'Tất cả', default: true },
	{ value: 'location1', label: 'An Giang' },
	{ value: 'location2', label: 'Bắc Kạn' },
	{ value: 'location3', label: 'Tuyên Quang' },
	{ value: 'location4', label: 'Thái Nguyên' },
	{ value: 'location5', label: 'Bạc Liêu' },
	{ value: 'location6', label: 'Bắc Ninh' },
	{ value: 'location7', label: 'Bến Tre' },
	{ value: 'location8', label: 'Gia Lai' },
	{ value: 'location9', label: 'Quảng Trị' },
];

const filterGroupOptions = [
	{
		label: 'Lọc', options: [
			{ label: 'Feature', value: 'feature', icon: '' },
			{ label: 'Random', value: 'random', icon: '' },
			{ label: 'Ngày', value: 'day', icon: '' },
			{ label: 'Lượt xem', value: 'view', icon: '' },
			{ label: 'Lượt vote', value: 'vote', icon: '' },
			{ label: 'Title', value: 'title', icon: '' },
		]
	},
	{
		label: 'Sắp xếp', options: [
			{ label: 'Tăng dần', value: 'asc', icon: <BarsArrowUpIcon style={{ width: '16px', display: 'inline' }} /> },
			{ label: 'Giảm dần', value: 'desc', icon: <BarsArrowDownIcon style={{ width: '16px', display: 'inline' }} /> },
		]
	}
];

const Vote = () => {
	return (
		<div>
			<div className='p-5 text-center m-auto w-[50%]'>
				<Title level={4} style={{ color: "#142A6C" }}>Bình chọn ảnh dự thi Happy Vietnam 2024</Title>
				<div className='flex justify-center items-center mb-5 h-10'>
					<Select
						defaultValue="Vị trí"
						className='flex grid-rows-1 h-10'
						dropdownStyle={{ minWidth: '200px' }}
						menuItemSelectedIcon={<CheckOutlined />} // C
					>
						{locationOptions.map(option => (
							<Option key={option.value} value={option.value}>{option.label}</Option>
						))}
					</Select>
					<Input
						placeholder="Tìm kiếm..."
						className='flex grid-rows-8 h-10 mr-2'
						suffix={<Button icon={<SearchOutlined className='text-white' />} className='bg-[#2563EB]' />} />
					<Select
						defaultValue="Sắp xếp"
						className='flex grid-rows-1 h-10'
						dropdownStyle={{ minWidth: '200px' }}
						suffixIcon={null}
						// prefix={<FilterOutlined />}
						menuItemSelectedIcon={<CheckOutlined />}
					>
						{filterGroupOptions.map(group => (
							<Select.OptGroup key={group.label} label={group.label}>
								{group.options.map(option => (
									<Option  key={option.value} value={option.value} className='flex items-center'>
										{option.icon && <span className='mr-2'>{option.icon}</span>}
										{option.label}
									</Option>
								))}
							</Select.OptGroup>
						))}
					</Select>
				</div>
				<Radio.Group defaultValue="Ảnh" buttonStyle="solid">
					<Radio.Button value="Ảnh">Ảnh</Radio.Button>
					<Radio.Button value="Bộ Ảnh">Bộ Ảnh</Radio.Button>
					<Radio.Button value="Video">Video</Radio.Button>
				</Radio.Group>

			</div>
			<PostPage contentClassName='p-4 w-[50%] m-auto'></PostPage>
			<PostPage contentClassName='p-4 w-[50%] m-auto'></PostPage>
			<PostPage contentClassName='p-4 w-[50%] m-auto'></PostPage>
		</div>

	);
};

export default Vote;
