import React, { useState } from "react";
import { Button, message, Upload } from "antd";
import UploadImageIcon from "@/components/Icons/UploadImageIcon";
import { CloseCircleOutlined, DeleteOutlined } from "@ant-design/icons";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { IResource } from "@/models/resource";
import { getHappyStatic, getLinkStatic, getS3URL } from "@/utils/url-utils";
import { ISubmissionResourceData } from "@/models/submission";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";

const { Dragger } = Upload;

const UploadPhoto = ({
    fileList = null,
    onChange = null,
    happyEvent = null,
}: {
    fileList?: ISubmissionResourceData[];
    onChange?: any;
    happyEvent?: IHpvnEvent;
}) => {
    const { t } = useAuth();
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
                watermark.src = `${getHappyStatic("images/happy-vietnam-logo.png")}?ts=${Date.now()}`;
                watermark.crossOrigin = "anonymous";
                watermark.onload = () => {
                    const watermarkWidth = targetWidth * 0.25; // Watermark chiếm 20% chiều rộng ảnh
                    const aspectRatio = watermark.height / watermark.width;
                    const watermarkHeight = watermarkWidth * aspectRatio;

                    // Vẽ watermark ở góc phải dưới
                    context?.drawImage(
                        watermark,
                        targetWidth - watermarkWidth - 20, // Cách lề phải 20px
                        targetHeight - watermarkHeight - 50, // Cách lề dưới 20px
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

                    console.log("vao day ma sadsadsad laod");
                    canvas.toBlob(
                        blob => {
                            console.log("vao sadsa laod");
                            if (blob) {
                                const thumbnailFile = new File([blob], thumbnailName, {
                                    type: "image/jpeg",
                                });
                                resolve(thumbnailFile);
                            } else {
                                reject(new Error(t("hpvn.errThumb")));
                            }
                        },
                        "image/jpeg",
                        1.0, // Chất lượng 80%
                    );
                };

                watermark.onerror = error => {
                    console.log("vao day ma watermark", error);
                    reject(new Error(t("hpvn.failwatermark")));
                };
            };

            image.onerror = error => {
                reject(new Error(t("hpvn.uploadfail")));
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
                    message.error(t("hpvn.uploadfail"));
                    onError(t("hpvn.uploadfail"));
                    return;
                }

                const resourceThumbnail = await postUploadResource(happyEvent.slug, thumbnailFile, "thump");
                if (resourceThumbnail == null) {
                    onError("Upload failed");
                    message.error(`${file.name} ${t("hpvn.uploadfail")}`);
                    return;
                }

                const resource = await postUploadResource(happyEvent.slug, file, "image");
                if (resource == null) {
                    onError("Upload failed");
                    message.error(`${file.name} ${t("hpvn.uploadfail")}`);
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
                message.success(`${file.name} ${t("hpvn.upload_success")}`);
            } catch (error) {
                onError(error);
                message.error(`${file.name} ${t("hpvn.uploadfail")}`);
            }
        },
        beforeUpload: (file: File) => {
            const isImage = file.type === "image/png" || file.type === "image/jpeg" || file.type === "image/jpg" || file.type === "image/gif";

            if (!isImage) {
                message.error("You can only upload PNG, JPG, JPEG, or GIF files!");
                return false;
            }

            const sizeMB = file.size / 1024 / 1024;
            if (sizeMB < 1) {
                message.error(t("hpvn.limitup"));
                return false;
            }
            if (sizeMB > 10) {
                message.error(t("hpvn.limitdown"));
                return false;
            }

            return true;
        },
        onChange: (info: any) => {
            const { status } = info.file;
            if (status === "done") {
                console.log(`${info.file.name} ${t("hpvn.upload_success")}`);
            } else if (status === "error") {
                console.log(`${info.file.name} ${t("hpvn.uploadfail")}`);
            }
        },
    };

    const handleRemoveImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange(null);
        message.success(t("hpvn.delete_success"));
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
                        <span style={{ color: "#1890ff", cursor: "pointer" }}>{t("thaonk.upl_file")}</span> {t("thaonk.drag_drop")}
                    </p>
                    <p className="ant-upload-hint">{t("hpvn.input_limit")}</p>
                </Dragger>
            )}
        </div>
    );
};

export default UploadPhoto;
