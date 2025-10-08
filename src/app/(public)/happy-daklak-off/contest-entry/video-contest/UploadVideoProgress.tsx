import React, { useState } from "react";
import { Progress, Upload, message } from "antd";
import VideoCameraIcon from "@/components/Icons/VideoCameraIcon";
import { CloseCircleOutlined } from "@ant-design/icons";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { getS3URL } from "@/utils/url-utils";
import { ISubmissionResourceData } from "@/models/submission";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";
import { UploadUtils } from "@/utils/upload-utils";

const { Dragger } = Upload;

const UploadVideoProgress = ({
    fileList = null,
    onChange = null,
    happyEvent = null,
}: {
    fileList?: ISubmissionResourceData[];
    onChange?: any;
    happyEvent: IHpvnEvent;
}) => {
    const { t } = useAuth();
    const [progress, setProgress] = useState(0);
    const [showProgress, setShowProgress] = useState(false);

    const generateThumbnail = (
        videoFile: File,
    ): Promise<{
        thumbnail: File;
        duration: number; // Trả về thời lượng video
    }> => {
        return new Promise((resolve, reject) => {
            const video = document.createElement("video");
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");

            video.preload = "metadata";
            video.src = URL.createObjectURL(videoFile);

            video.onloadedmetadata = () => {
                video.currentTime = Math.min(1, video.duration / 2);
            };

            video.onseeked = () => {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                context?.drawImage(video, 0, 0, canvas.width, canvas.height);
                URL.revokeObjectURL(video.src);

                // Chuyển canvas thành Blob và sau đó thành File
                canvas.toBlob(blob => {
                    if (blob) {
                        const originalName = videoFile.name || "thumbnail"; // Tên gốc hoặc mặc định là "thumbnail"
                        const baseName = originalName.replace(/\.[^/.]+$/, ""); // Loại bỏ đuôi nếu có
                        const thumbnailName = `${baseName}.jpg`; // Đổi thành đuôi .png
                        const thumbnailFile = new File([blob], thumbnailName, {
                            type: "image/jpeg",
                        });
                        resolve({
                            thumbnail: thumbnailFile,
                            duration: video.duration, // Trả về thời lượng video
                        });
                    } else {
                        reject(new Error("Failed to create thumbnail blob."));
                    }
                }, "image/jpg");
            };

            video.onerror = error => {
                reject(error);
            };
        });
    };

    const props = {
        name: "file",
        multiple: false,
        accept: ".mp4,.mov",
        maxCount: 1,
        showUploadList: false,
        customRequest: async (options: any) => {
            setProgress(0);
            setShowProgress(true);

            const { file, onSuccess, onError } = options;
            try {
                const thumbnailFile = await generateThumbnail(file); // Generate thumbnail from video
                if (thumbnailFile == null || thumbnailFile.thumbnail == null) {
                    message.error("You can only upload MP4 or MOV files!");
                    onError("You can only upload MP4 or MOV files!");
                    return;
                }

                const resourceThumbnail = await postUploadResource(happyEvent.slug, thumbnailFile.thumbnail, "thump");
                if (resourceThumbnail == null) {
                    message.error("You can only upload MP4 or MOV files!");
                    onError("You can only upload MP4 or MOV files!");
                    return;
                }

                const meta = { duration: thumbnailFile.duration };

                const resource = await UploadUtils.uploadFileWithXHR({
                    endpoint: `/action/happy/resource/${happyEvent.slug}`,
                    file,
                    type: "video",
                    meta: JSON.stringify({ meta }),
                    onProgress: handleProgress,
                });
                if (resource == null) {
                    message.error("You can only upload MP4 or MOV files!");
                    onError("You can only upload MP4 or MOV files!");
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

                setProgress(100);
                onSuccess(data, file);
                setTimeout(() => {
                    setShowProgress(false);
                }, 2000);

                message.success(`${file.name} video uploaded successfully.`);
            } catch (error) {
                console.error("Upload failed:", error);
                onError(error);
                message.error(`${file.name} video upload failed.`);
            }
        },
        beforeUpload: (file: File) => {
            const isVideo = file.type === "video/mp4" || file.type === "video/quicktime";
            if (!isVideo) {
                message.error("You can only upload MP4 or MOV files!");
            }
            const isLt10M = file.size / 1024 / 1024 < 500;
            if (!isLt10M) {
                message.error("Video must be smaller than 500MB!");
            }
            return isVideo && isLt10M;
        },
        onChange: (info: any) => {
            const { status } = info.file;
            if (status === "done") {
                console.log(`${info.file.name} video uploaded successfully.`);
            } else if (status === "error") {
                console.log(`${info.file.name} video upload failed.`);
            }
        },
    };

    const handleRemoveVideo = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onChange) {
            onChange([]);
        }
        setShowProgress(false);
        message.success("Video removed successfully.");
    };

    const handleProgress = (percent: number) => {
        const displayPercent = Math.min(percent, 99);
        setProgress(displayPercent);
    };

    return (
        <div>
            {fileList && fileList[0] && fileList[0].resource ? (
                <div style={{ position: "relative" }}>
                    <video
                        src={getS3URL(fileList[0].resource?.resourceId)}
                        controls
                        poster={getS3URL(fileList[0].thump?.resourceId) || ""}
                        style={{ width: "100%", height: "auto" }}
                    />
                    <CloseCircleOutlined
                        onClick={handleRemoveVideo}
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
                <Dragger {...props} style={{ border: "1px dashed #d9d9d9", padding: 16 }}>
                    <p className="flex flex-row justify-center">
                        <VideoCameraIcon />
                    </p>
                    <p className="ant-upload-text">
                        <span style={{ color: "#1890ff", cursor: "pointer" }}>{t("thaonk.upl_file")}</span> {t("thaonk.drag_drop")}
                    </p>
                    <p className="ant-upload-hint">MP4, MOV up to 500MB</p>

                    <div className="flex flex-col mt-2">
                        {/* {uploading ? <p>Đang xử lý upload file {fileName}</p> : null} */}
                        {showProgress ? <Progress strokeColor="#1890ff" percent={progress} type="line" /> : null}
                    </div>
                </Dragger>
            )}
        </div>
    );
};

export default UploadVideoProgress;
