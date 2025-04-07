"use client";

import React, { useState } from "react";
import { Form, Input, Button, Avatar, Upload, message } from "antd";
import "./editableInputWithAvatar.css";
import { LoadingOutlined, PlusOutlined, UserOutlined } from "@ant-design/icons";
import { useAuth } from "@/providers/auth";
import { postUpdateAvatar } from "@/modules/auth/get-me";
import { getS3URL } from "@/utils/url-utils";

interface EditableInputWithAvatarProps {
    value: string;
    avatar?: string;
    checkValid?: (text: string) => string;
    onChange?: (text: string) => void;
    onChangeAvatar?: (text: string) => void;
}

const EditableInputWithAvatar: React.FC<EditableInputWithAvatarProps> = ({ value, avatar, checkValid, onChange, onChangeAvatar }) => {
    const [isEditable, setIsEditable] = useState(false);
    const [inputValue, setInputValue] = useState(value);
    const [loading, setLoading] = useState<boolean>(false);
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
                    <div className="">
                        {
                            <Upload
                                name="avatar"
                                listType="picture-circle"
                                className="avatar-uploader"
                                showUploadList={false}
                                action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
                                customRequest={async (options: any) => {
                                    const { file, onSuccess, onError } = options;
                                    try {
                                        const resource = await postUpdateAvatar(file);
                                        console.log("resource:", resource);

                                        if (resource == null || !resource.data || !resource.data?.user) {
                                            onError("Upload failed");
                                            message.error(`${file.name} file upload failed.`);
                                            return;
                                        }

                                        console.log("onChangeAvatar");
                                        if (onChangeAvatar) {
                                            onChangeAvatar(resource.data?.user.avatar);
                                        }
                                        console.log("onSuccess");
                                        onSuccess(resource.data?.user.avatar, file);
                                        console.log(" asd ad");
                                        message.success(`${file.name} file uploaded successfully.`);
                                    } catch (error) {
                                        onError(error);
                                        message.error(`${file.name} file upload failed.`);
                                        console.log("message", file?.name, error);
                                    }
                                }}
                                beforeUpload={(file: File) => {
                                    const isImage = file.type === "image/png" || file.type === "image/jpeg" || file.type === "image/jpg";
                                    if (!isImage) {
                                        message.error("You can only upload PNG, JPG, JPEG, or GIF files!");
                                    }
                                    const isLt5M = file.size / 1024 / 1024 < 5;
                                    if (!isLt5M) {
                                        message.error("Image must be smaller than 5MB!");
                                    }
                                    return isImage && isLt5M;
                                }}
                                onChange={info => {
                                    if (info.file.status === "uploading") {
                                        setLoading(true);
                                        return;
                                    }
                                    if (info.file.status === "done") {
                                        setLoading(false);
                                    } else if (info.file.status === "error") {
                                        setLoading(false);
                                    }
                                }}
                            >
                                {avatar && !loading ? (
                                    <img
                                        src={getS3URL(avatar)}
                                        alt="avatar"
                                        className="w-full h-full "
                                        style={{
                                            borderRadius: "50%",
                                        }}
                                    />
                                ) : (
                                    <button style={{ border: 0, background: "none" }} type="button">
                                        {loading ? <LoadingOutlined /> : <PlusOutlined />}
                                        <div style={{ marginTop: 8 }}>Upload</div>
                                    </button>
                                )}
                            </Upload>
                        }
                    </div>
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
