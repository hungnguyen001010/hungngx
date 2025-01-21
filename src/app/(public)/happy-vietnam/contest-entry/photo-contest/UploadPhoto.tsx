import React, { useState } from "react";
import { Button, message, Upload } from "antd";
import UploadImageIcon from "@/components/Icons/UploadImageIcon";
import { CloseCircleOutlined, DeleteOutlined } from "@ant-design/icons";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { IResource } from "@/models/resource";
import { getS3URL } from "@/utils/url-utils";
import { ISubmissionResourceData } from "@/models/submission";

const { Dragger } = Upload;

const UploadPhoto = ({ fileList = null, onChange = null }: { fileList?: ISubmissionResourceData[]; onChange?: any }) => {
    const generateThumbnailFromImage = (imageFile: File): Promise<File> => {
        return new Promise((resolve, reject) => {
            const image = new Image();
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");

            image.src = URL.createObjectURL(imageFile);

            image.onload = () => {
                const maxDimension = 1024; // Kích thước tối đa
                let targetWidth = image.width;
                let targetHeight = image.height;

                // Tính toán lại kích thước để giữ tỉ lệ
                if (targetWidth > maxDimension || targetHeight > maxDimension) {
                    if (targetWidth > targetHeight) {
                        targetHeight = (targetHeight / targetWidth) * maxDimension;
                        targetWidth = maxDimension;
                    } else {
                        targetWidth = (targetWidth / targetHeight) * maxDimension;
                        targetHeight = maxDimension;
                    }
                }

                canvas.width = targetWidth;
                canvas.height = targetHeight;

                context?.drawImage(image, 0, 0, targetWidth, targetHeight);

                URL.revokeObjectURL(image.src);

                // Xử lý tên file từ imageFile
                const originalName = imageFile.name || "thumbnail"; // Tên gốc hoặc mặc định là "thumbnail"
                const baseName = originalName.replace(/\.[^/.]+$/, ""); // Loại bỏ đuôi nếu có
                const thumbnailName = `${baseName}.jpg`; // Đổi thành đuôi .jpg

                // Chuyển canvas thành Blob và sau đó thành File với chất lượng 80%
                canvas.toBlob(
                    blob => {
                        if (blob) {
                            const thumbnailFile = new File([blob], thumbnailName, {
                                type: "image/jpeg",
                            });
                            resolve(thumbnailFile);
                        } else {
                            reject(new Error("Failed to create thumbnail blob."));
                        }
                    },
                    "image/jpeg",
                    0.2,
                );
            };

            image.onerror = error => {
                reject(error);
            };
        });
    };

    const props = {
        name: "file",
        multiple: false,
        accept: ".png,.jpg,.jpeg,.gif",
        maxCount: 1,
        customRequest: async (options: any) => {
            const { file, onSuccess, onError } = options;
            try {
                const thumbnailFile = await generateThumbnailFromImage(file);
                if (thumbnailFile == null) {
                    message.error("file upload failed!");
                    onError("file upload failed!");
                    return;
                }

                const resourceThumbnail = await postUploadResource(thumbnailFile, "thump");
                if (resourceThumbnail == null) {
                    onError("Upload failed");
                    message.error(`${file.name} file upload failed.`);
                    return;
                }

                const resource = await postUploadResource(file, "image");
                if (resource == null) {
                    onError("Upload failed");
                    message.error(`${file.name} file upload failed.`);
                    return;
                }
                const data = [
                    {
                        resource: resource,
                        thump: resourceThumbnail,
                    },
                ];

                if (onChange) {
                    onChange(data);
                }
                onSuccess(data, file);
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
            {fileList && fileList[0] && fileList[0].resource ? (
                <div style={{ position: "relative" }}>
                    <img src={getS3URL(fileList[0].resource.resourceId)} alt="Uploaded" style={{ width: "100%", height: "auto" }} />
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
