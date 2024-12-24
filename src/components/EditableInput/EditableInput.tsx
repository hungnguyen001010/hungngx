'use client';

import React, { useState } from 'react';
import { Input, Button, Form } from 'antd';

interface EditableInputProps {
	label: string;
	value: string;
	icon: React.ReactNode;
}

const EditableInput: React.FC<EditableInputProps> = ({ label, value, icon }) => {
	const [isEditable, setIsEditable] = useState(false);
	const [inputValue, setInputValue] = useState(value);
	const [tempValue, setTempValue] = useState(value);

	const handleEditClick = () => {
		setTempValue(inputValue);
		setIsEditable(true);
	};

	const handleCancelClick = () => {
		setIsEditable(false);
		setTempValue(inputValue);
	};

	const handleConfirmClick = () => {
		setInputValue(tempValue);
		setIsEditable(false);
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setTempValue(e.target.value);
	};

	return (
		<Form.Item label={
			<div className="flex items-center">
				{icon && <div className="mr-2">{icon}</div>}
				{label}
			</div>
		}>
			<div className="flex flex-col">
				<div className="flex items-center justify-between w-full">
					<Input
						value={tempValue}
						readOnly={!isEditable}
						placeholder='Chưa có thông tin'
						onChange={handleChange}
						className={isEditable ? '' : 'readonly-input'}
					/>
					{!isEditable && (
						<Button type="default" onClick={handleEditClick} className="ml-2">Chỉnh sửa</Button>
					)}
				</div>
				{isEditable && (
					<div className="flex justify-end gap-2 mt-2">
						<Button color="primary" variant="filled" className='text-primary' onClick={handleCancelClick}>Huỷ bỏ</Button>
						<Button color="primary" variant="solid" className='bg-primary' onClick={handleConfirmClick}>Xác nhận</Button>
					</div>
				)}
			</div>
		</Form.Item>
	);
};

export default EditableInput;