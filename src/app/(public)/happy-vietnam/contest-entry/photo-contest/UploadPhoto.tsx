import React, { useState } from "react";
import { Button, message, Upload } from "antd";
import UploadImageIcon from "@/components/Icons/UploadImageIcon";
import { CloseCircleOutlined, DeleteOutlined } from "@ant-design/icons";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { IResource } from "@/models/resource";
import { getS3URL } from "@/utils/url-utils";

const { Dragger } = Upload;

const UploadPhoto = ({ fileList = null, onChange = null }: { fileList?: IResource[]; onChange?: any }) => {
    const props = {
        name: "file",
        multiple: false,
        accept: ".png,.jpg,.jpeg,.gif",
        maxCount: 1,
        customRequest: async (options: any) => {
            const { file, onSuccess, onError } = options;
            try {
                const resource = await postUploadResource(file, "image");
                if (resource == null) {
                    onError("Upload failed");
                    message.error(`${file.name} file upload failed.`);
                    return;
                }
                resource.signedUrl = getS3URL(resource.resourceId);
                if (onChange) {
                    onChange([resource]);
                }
                onSuccess(resource, file);
                message.success(`${file.name} file uploaded successfully.`);
            } catch (error) {
                onError(error);
                message.error(`${file.name} file upload failed.`);
            }
        },
        beforeUpload: (file: File) => {
            const isImage = file.type === "image/png" || file.type === "image/jpeg" || file.type === "image/jpg" || file.type === "image/gif";
            if (!isImage) {
                message.error("You can only upload PNG, JPG, JPEG, or GIF files!");
            }
            const isLt10M = file.size / 1024 / 1024 < 10;
            if (!isLt10M) {
                message.error("Image must be smaller than 10MB!");
            }
            return isImage && isLt10M;
        },
        onChange: (info: any) => {
            const { status } = info.file;
            if (status === "done") {
                console.log(`${info.file.name} file uploaded successfully.`);
            } else if (status === "error") {
                console.log(`${info.file.name} file upload failed.`);
            }
        },
    };

    const handleRemoveImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(null);
        message.success("Image removed successfully.");
    };

    return (
        <div>
            {fileList && fileList[0] ? (
                <div style={{ position: "relative" }}>
                    <img src={fileList[0]?.signedUrl} alt="Uploaded" style={{ width: "100%", height: "auto" }} />
                    <CloseCircleOutlined
                        onClick={handleRemoveImage}
                        style={{
                            position: "absolute",
                            top: 20,
                            right: 20,
                            fontSize: "30px",
                            color: "white",
                            background: "none",
                            borderRadius: "50%",
                            cursor: "pointer",
                            zIndex: 10,
                        }}
                    />
                    <Dragger
                        {...props}
                        style={{ border: "1px dashed #d9d9d9", padding: 16, position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0 }}
                    />
                </div>
            ) : (
                <Dragger {...props} style={{ border: "1px dashed #d9d9d9", padding: 16 }}>
                    <p className="flex flex-row justify-center">
                        <UploadImageIcon />
                    </p>
                    <p className="ant-upload-text">
                        <span style={{ color: "#1890ff", cursor: "pointer" }}>Tải lên một tập tin</span> hoặc kéo và thả
                    </p>
                    <p className="ant-upload-hint">PNG, JPG, GIF up to 10MB</p>
                </Dragger>
            )}
        </div>
    );
};

export default UploadPhoto;
