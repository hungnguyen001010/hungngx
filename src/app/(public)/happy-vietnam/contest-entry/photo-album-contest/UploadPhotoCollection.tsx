"use client";

import React, { useEffect, useState } from "react";
import { Upload, message, Button, Row, Col, Modal, Input, Typography } from "antd";
import UploadImageIcon from "@/components/Icons/UploadImageIcon";
import { CloseCircleOutlined } from "@ant-design/icons";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { IResource } from "@/models/resource";
import { getHappyStatic, getLinkStatic, getS3URL } from "@/utils/url-utils";
import { ISubmissionResourceData } from "@/models/submission";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";
import { sleep } from "@/common/sleep";

const { Dragger } = Upload;

const UploadPhotoCollection = ({
    fileList,
    resetPhotoCollection,
    onChange,
    happyEvent,
}: {
    fileList?: ISubmissionResourceData[];
    resetPhotoCollection?: any;
    onChange?: any;
    happyEvent?: IHpvnEvent;
}) => {
    useEffect(() => {
        if (resetPhotoCollection) {
            onChange(null);
        }
    }, [onChange, resetPhotoCollection]);
    const { t, isMobile } = useAuth();
    const [showIndex, setShowIndex] = useState<number>(-1);
    const [desc, setDesc] = useState<string>("");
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

                    canvas.toBlob(
                        blob => {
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
                    reject(new Error(t("hpvn.failwatermark")));
                };
            };

            image.onerror = error => {
                reject(new Error(t("hpvn.uploadfail")));
            };
        });
    };

    const handleUpload = async (
        file: File,
        index: number,
    ): Promise<{
        resource: IResource;
        thump: IResource;
    }> => {
        return new Promise((resolve, reject) => {
            (async () => {
                try {
                    const thumbnailFile = await generateThumbnailFromImage(file);
                    if (thumbnailFile == null) {
                        reject(t("hpvn.uploadfail"));
                        return;
                    }

                    const resourceThumbnail = await postUploadResource(happyEvent.slug, thumbnailFile, "thump");
                    if (resourceThumbnail == null) {
                        reject(`${file.name} ${t("hpvn.uploadfail")}`);
                        return;
                    }

                    const resource = await postUploadResource(happyEvent.slug, file, "image");
                    if (!resource) {
                        reject(`${file.name} ${t("hpvn.uploadfail")}`);
                        return;
                    }

                    resolve({
                        resource: resource,
                        thump: resourceThumbnail,
                    });
                } catch (error) {
                    reject(`${file.name} ${t("hpvn.uploadfail")}`);
                }
            })();
        });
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
        message.success(t("hpvn.delete_success"));
    };

    const renderUploadItem = (label: string, index: number) => {
        return (
            <Col span={isMobile ? 12 : 6} key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                {fileList[index] && fileList[index].resource ? (
                    <div style={{ position: "relative" }} className="w-full h-[150px]">
                        <img src={getS3URL(fileList[index]?.resource?.resourceId)} alt="Uploaded" className="w-full h-full object-cover" />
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
                        className="w-full min-h-[150px] v-upload-mutil"
                        customRequest={async (options: any) => {
                            const { file, onSuccess, onError } = options;
                            try {
                                const resource = await handleUpload(file, index);
                                const newfileList = [...fileList];
                                newfileList[index] = resource;
                                if (onChange) {
                                    onChange(newfileList);
                                }
                                console.log("newfileList", newfileList);
                                message.success(`${file.name} ${t("hpvn.upload_success")}`);
                                onSuccess(null, file);
                            } catch (error) {
                                onError(error);
                            }
                        }}
                        beforeUpload={(file: File) => {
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
                        }}
                        style={{ border: "1px dashed #d9d9d9", padding: 16 }}
                    >
                        <p className="flex flex-row justify-center">
                            <UploadImageIcon />
                        </p>
                        <p className="ant-upload-text">
                            <span style={{ color: "#1890ff", cursor: "pointer" }}>{label}</span>
                        </p>
                    </Dragger>
                )}
                <Button
                    type="link"
                    className="text-[#9CA3AF] px-0"
                    onClick={() => {
                        if (fileList[index] && fileList[index].resource && fileList[index].resource.resourceId) {
                            setShowIndex(index);
                        } else {
                            message.error(t("hpvn.please_upload"));
                        }
                    }}
                >
                    {fileList[index] && fileList[index].resource && fileList[index].desc ? (
                        <div className="text-multi-line-2 mt-3 text-gray-500 finter-tech text-left">
                            <React.Fragment>{fileList[index].desc}</React.Fragment>
                        </div>
                    ) : (
                        <div className="text-multi-line-2 mt-3 text-gray-400 font-inter-menu">
                            <React.Fragment>+ {t("thaonk.add_des")}</React.Fragment>
                        </div>
                    )}
                </Button>
            </Col>
        );
    };

    const handleClose = () => {
        setDesc("");
        setShowIndex(-1);
    };

    return (
        <div>
            <Row gutter={[16, 16]}>
                {renderUploadItem(t("share.avatar"), 0)}
                {Array.from({ length: fileList?.length == 0 ? 1 : fileList?.length }, (_, index) => {
                    return renderUploadItem(t("share.photo") + ` ${index + 2}`, index + 1);
                })}
            </Row>
            <Modal closeIcon={false} open={showIndex >= 0} onClose={handleClose} onCancel={handleClose} width={"312px"} footer={null}>
                <div className="flex flex-col flex-center">
                    <h2 className="modal-title finter-6-mediun text-gray-900 text-center">Mô tả</h2>
                    <div className="modal-content finter-left text-gray-500 text-center w-full mb-8">
                        <Input.TextArea rows={6} placeholder="Nhập mô tả tác phẩm..." value={desc} onChange={e => setDesc(e.target.value)}></Input.TextArea>
                    </div>
                    <div className="modal-footer flex gap-3 w-full">
                        <Button className="cancel-btn w-full" style={{ width: "100%" }} onClick={handleClose}>
                            Hủy
                        </Button>
                        <Button
                            className="login-btn w-full"
                            style={{ width: "100%" }}
                            type="primary"
                            onClick={() => {
                                const newfileList = [...fileList];
                                newfileList[showIndex] = {
                                    ...newfileList[showIndex],
                                    desc: desc,
                                };
                                if (onChange) {
                                    onChange(newfileList);
                                }
                                handleClose();
                            }}
                        >
                            Xác nhận
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default UploadPhotoCollection;
