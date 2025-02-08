"use client";

import React, { useState } from "react";
import { Form, Input, Button, Avatar } from "antd";
import "./editableInputWithAvatar.css";
import { UserOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";

interface EditableInputWithAvatarProps {
    value: string;
    avatar?: string;
    checkValid?: (text: string) => string;
    onChange?: (text: string) => void;
}

const EditableInputWithAvatar: React.FC<EditableInputWithAvatarProps> = ({ value, avatar, checkValid, onChange }) => {
    const [isEditable, setIsEditable] = useState(false);
    const [inputValue, setInputValue] = useState(value);
    const [tempValue, setTempValue] = useState(value);
    const { t } = useAuth();

    const handleEditClick = () => {
        setTempValue(inputValue);
        setIsEditable(true);
    };

    const handleCancelClick = () => {
        setTempValue(inputValue);
        setIsEditable(false);
    };

    const handleConfirmClick = () => {
        const valueNew = tempValue?.trim() || "";
        if (checkValid) {
            const err = checkValid(valueNew);
            if (err) {
                // setError(err);
                return;
            }
        }
        setInputValue(valueNew);
        setIsEditable(false);
        if (onChange) {
            onChange(valueNew);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTempValue(e.target.value);
    };

    return (
        <Form.Item
            // label={
            // 	<div className="flex items-center mb-0">
            // 		{label}
            // 	</div>
            // }
            className="editable-input"
        >
            <div className="flex flex-col">
                <div className="flex flex-row items-center">
                    <div className="">{<Avatar size={64} icon={<UserOutlined />} src={avatar} alt="" />}</div>
                    <Input
                        value={tempValue}
                        readOnly={!isEditable}
                        placeholder={t("new.no_info")}
                        onChange={handleChange}
                        className={`h-7 ${isEditable ? "" : "h-7 pointer-events-none bg-transparent border-none"}`}
                    />
                    {!isEditable && (
                        <Button type="default" onClick={handleEditClick} className="ml-2">
                            {t("share.edit")}
                        </Button>
                    )}
                </div>
            </div>
            {isEditable && (
                <div className="flex justify-end gap-2 mt-2">
                    <Button type="default" onClick={handleCancelClick}>
                        {t("share.cancel")}
                    </Button>
                    <Button type="primary" onClick={handleConfirmClick}>
                        {t("new.confirm")}
                    </Button>
                </div>
            )}
        </Form.Item>
    );
};

export default EditableInputWithAvatar;
