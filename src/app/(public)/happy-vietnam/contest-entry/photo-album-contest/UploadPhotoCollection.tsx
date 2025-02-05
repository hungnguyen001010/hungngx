"use client";

import React, { useEffect, useState } from "react";
import { Upload, message, Button, Row, Col } from "antd";
import UploadImageIcon from "@/components/Icons/UploadImageIcon";
import { CloseCircleOutlined } from "@ant-design/icons";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { IResource } from "@/models/resource";
import { getLinkStatic, getS3URL } from "@/utils/url-utils";
import { ISubmissionResourceData } from "@/models/submission";
import { useAuth } from "@/providers/auth";

const { Dragger } = Upload;

interface IUploadPhotoCollectionProps {
    resetPhotoCollection: boolean;
}

const UploadPhotoCollection: React.FC<IUploadPhotoCollectionProps> = ({
    fileList,
    resetPhotoCollection,
    onChange,
}: {
    fileList?: ISubmissionResourceData[];
    resetPhotoCollection?: any;
    onChange?: any;
}) => {
    useEffect(() => {
        if (resetPhotoCollection) {
            onChange(null);
        }
    }, [onChange, resetPhotoCollection]);
    const {  t} = useAuth();
    const generateThumbnailFromImage = (imageFile: File): Promise<File> => {
        return new Promise((resolve, reject) => {
            const image = new Image();
            const watermark = new Image();
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");

            // Tải ảnh chính
            image.src = URL.createObjectURL(imageFile);
            image.onload = () => {
                const maxDimension = 1024;
                let targetWidth = image.width;
                let targetHeight = image.height;

                // Tính toán lại kích thước để giữ nguyên tỉ lệ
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

                // Vẽ ảnh chính lên canvas
                context?.drawImage(image, 0, 0, targetWidth, targetHeight);

                // Tải watermark sau khi ảnh chính đã sẵn sàng
                watermark.src = getLinkStatic("images/happy-vietnam-logo.png");
                watermark.onload = () => {
                    const watermarkWidth = targetWidth * 0.2; // Watermark chiếm 20% chiều rộng ảnh
                    const aspectRatio = watermark.height / watermark.width;
                    const watermarkHeight = watermarkWidth * aspectRatio;

                    // Vẽ watermark ở góc phải dưới
                    context?.drawImage(
                        watermark,
                        targetWidth - watermarkWidth - 20, // Cách lề phải 20px
                        targetHeight - watermarkHeight - 20, // Cách lề dưới 20px
                        watermarkWidth,
                        watermarkHeight,
                    );

                    // Clean up URLs
                    URL.revokeObjectURL(image.src);
                    URL.revokeObjectURL(watermark.src);

                    // Tạo file mới từ canvas
                    const originalName = imageFile.name || "thumbnail"; // Tên gốc hoặc mặc định là "thumbnail"
                    const baseName = originalName.replace(/\.[^/.]+$/, ""); // Loại bỏ đuôi nếu có
                    const thumbnailName = `${baseName}.jpg`; // Đổi thành đuôi .jpg

                    canvas.toBlob(
                        blob => {
                            if (blob) {
                                const thumbnailFile = new File([blob], thumbnailName, {
                                    type: "image/jpeg",
                                });
                                resolve(thumbnailFile);
                            } else {
                                reject(new Error("Failed to create thumbnail with watermark."));
                            }
                        },
                        "image/jpeg",
                        0.8, // Chất lượng 80%
                    );
                };

                watermark.onerror = error => {
                    reject(new Error("Failed to load watermark image."));
                };
            };

            image.onerror = error => {
                reject(new Error("Failed to load image."));
            };
        });
    };

    const handleUpload = async (file: File, index: number) => {
        try {
            const thumbnailFile = await generateThumbnailFromImage(file);
            if (thumbnailFile == null) {
                message.error("file upload failed!");
                return;
            }

            const resourceThumbnail = await postUploadResource(thumbnailFile, "thump");
            if (resourceThumbnail == null) {
                message.error(`${file.name} file upload failed.`);
                return;
            }

            const resource = await postUploadResource(file, "image");
            if (!resource) {
                message.error(`${file.name} file upload failed.`);
                return;
            }

            const newfileList = [...fileList];
            newfileList[index] = {
                resource: resource,
                thump: resourceThumbnail,
            };
            if (onChange) {
                onChange(newfileList);
            }
            message.success(`${file.name} file uploaded successfully.`);
        } catch (error) {
            message.error(`${file.name} file upload failed.`);
        }
    };

    const handleRemoveImage = (index: number) => {
        const newfileList = [...fileList];
        if (index == 0) {
            newfileList.splice(index, 1);
        } else {
            newfileList[index] = null;
        }

        if (onChange) {
            onChange(newfileList);
        }
        message.success("Image removed successfully.");
    };

    const renderUploadItem = (label: string, index: number) => (
        
        <Col span={4} key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            {fileList[index] && fileList[index].resource ? (
                <div style={{ position: "relative" }}>
                    <img src={getS3URL(fileList[index]?.resource?.resourceId)} alt="Uploaded" style={{ width: "100%", height: "auto" }} />
                    <CloseCircleOutlined
                        onClick={() => handleRemoveImage(index)}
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
                        const isImage = file.type === "image/png" || file.type === "image/jpeg" || file.type === "image/jpg" || file.type === "image/gif";
                        if (!isImage) {
                            message.error("You can only upload PNG, JPG, JPEG, or GIF files!");
                        }
                        const isLt10M = file.size / 1024 / 1024 < 10;
                        if (!isLt10M) {
                            message.error("Image must be smaller than 10MB!");
                        }
                        return isImage && isLt10M;
                    }}
                    style={{ border: "1px dashed #d9d9d9", padding: 16 }}
                >
                    <p className="flex flex-row justify-center">
                        <UploadImageIcon />
                    </p>
                    <p className="ant-upload-text">
                        <span style={{ color: "#1890ff", cursor: "pointer" }}>{label}</span> {t('thaonk.drag_drop')}
                    </p>
                    <p className="ant-upload-hint">PNG, JPG, GIF up to 10MB</p>
                </Dragger>
            )}
            <Button type="link" className="text-[#9CA3AF]">
                + {t('thaonk.add_des')}
            </Button>
        </Col>
    );

    return (
        <div>
            <Row gutter={[16, 16]}>
                {renderUploadItem(t('share.avatar'), 0)}
                {Array.from({ length: fileList?.length + 1 }, (_, index) => {
                    return renderUploadItem(t('share.photo') + ` ${index + 2}`, index + 1);
                })}
            </Row>
        </div>
    );
};

export default UploadPhotoCollection;
