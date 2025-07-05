import React, { useState } from "react";
import { Upload, message, Progress } from "antd";
import { UploadProps } from "antd/es/upload";
import { CloseCircleOutlined } from "@ant-design/icons";
import VideoCameraIcon from "@/components/Icons/VideoCameraIcon";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { IHpvnEvent } from "@/models/hpvn";
import { getS3URL } from "@/utils/url-utils";
import { ISubmissionResourceData } from "@/models/submission";
import { UploadUtils } from "@/utils/upload-utils";

const { Dragger } = Upload;

const UploadVideoProgress = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const [fileList, setFileList] = useState<ISubmissionResourceData[]>([]);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [showProgress, setShowProgress] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleProgress = (percent: number) => {
        const displayPercent = Math.min(percent, 99);
        setProgress(displayPercent);
    };

    const generateThumbnail = (videoFile: File): Promise<{ thumbnail: File; duration: number }> => {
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

                canvas.toBlob(blob => {
                    if (blob) {
                        const baseName = videoFile.name.replace(/\.[^/.]+$/, "");
                        const thumbnailFile = new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
                        resolve({ thumbnail: thumbnailFile, duration: video.duration });
                    } else {
                        reject(new Error("Failed to create thumbnail blob."));
                    }
                }, "image/jpeg");
            };

            video.onerror = error => {
                reject(error);
            };
        });
    };

    const props: UploadProps = {
        name: "file",
        multiple: false,
        accept: ".mp4,.mov",
        maxCount: 1,
        showUploadList: false,
        customRequest: async ({ file, onSuccess, onError }) => {
            const videoFile = file as File;
            setUploading(true);
            setProgress(0);
            setShowProgress(true);
            setFileName(videoFile.name);

            try {
                const { thumbnail, duration } = await generateThumbnail(videoFile);

                const resourceThumbnail = await postUploadResource(happyEvent.slug, thumbnail, "thump");
                if (!resourceThumbnail) throw new Error("Thumbnail upload failed");

                const resourceVideo = await UploadUtils.uploadFileWithXHR({
                    endpoint: `/action/happy/resource/${happyEvent.slug}`,
                    file: videoFile,
                    type: "video",
                    meta: JSON.stringify({ duration }),
                    onProgress: handleProgress,
                });

                const data: ISubmissionResourceData[] = [
                    {
                        resource: resourceVideo,
                        thump: resourceThumbnail,
                    },
                ];
                setProgress(100);
                setFileList(data);
                message.success(`${videoFile.name} uploaded successfully.`);

                setTimeout(() => {
                    setShowProgress(false);
                }, 2000);
                onSuccess?.(data, videoFile);
            } catch (err) {
                console.error("Upload failed:", err);
                message.error(`${videoFile.name} upload failed.`);
                onError?.(err);
            } finally {
                setUploading(false);
            }
        },
        beforeUpload: (file: File) => {
            const isVideo = file.type === "video/mp4" || file.type === "video/quicktime";
            if (!isVideo) {
                message.error("You can only upload MP4 or MOV files!");
            }
            const isLt500MB = file.size / 1024 / 1024 < 500;
            if (!isLt500MB) {
                message.error("Video must be smaller than 500MB!");
            }
            return isVideo && isLt500MB;
        },
    };

    const handleRemoveVideo = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFileList([]);
        setShowProgress(false);
        message.success("Video removed successfully.");
    };

    return (
        <div>
            {fileList.length > 0 && fileList[0].resource ? (
                <div style={{ position: "relative" }}>
                    <video
                        src={getS3URL(fileList[0].resource.resourceId)}
                        controls
                        poster={getS3URL(fileList[0].thump?.resourceId)}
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
                        <span style={{ color: "#1890ff", cursor: "pointer" }}>Click or drag file to upload</span> your video
                    </p>
                    <p className="ant-upload-hint">Supports MP4, MOV up to 500MB</p>

                    <div className="flex flex-col mt-2">
                        {/* {uploading ? <p>Đang xử lý upload file {fileName}</p> : null} */}
                        {showProgress ? <Progress strokeColor="#1890ff" size={[400, 20]} percent={progress} type="line" /> : null}
                    </div>
                </Dragger>
            )}
        </div>
    );
};

export default UploadVideoProgress;
