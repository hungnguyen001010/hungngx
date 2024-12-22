import React, { useState } from "react";
import { Upload, message } from "antd";
import VideoCameraIcon from "@/components/Icons/VideoCameraIcon";
import { CloseCircleOutlined } from "@ant-design/icons";
import { postUploadResource } from "@/modules/hpvn/post-image-client";
import { IResource } from "@/models/resource";
import { getS3URL } from "@/utils/url-utils";

const { Dragger } = Upload;

const UploadVideo = ({ fileList = null, onChange = null }: { fileList?: IResource[]; onChange?: any }) => {
    const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null); // State for the video thumbnail

    const generateThumbnail = (videoFile: File): Promise<string> => {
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
                const thumbnailUrl = canvas.toDataURL("image/png");
                resolve(thumbnailUrl);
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
        customRequest: async (options: any) => {
            const { file, onSuccess, onError } = options;
            try {
                const thumbnailUrl = await generateThumbnail(file); // Generate thumbnail from video
                if (thumbnailUrl == null) {
                    message.error("You can only upload MP4 or MOV files!");
                    onError("You can only upload MP4 or MOV files!");
                    return;
                }
                const resource = await postUploadResource(file, "video");
                if (resource == null) {
                    message.error("You can only upload MP4 or MOV files!");
                    onError("You can only upload MP4 or MOV files!");
                    return;
                }
                resource.signedUrl = getS3URL(resource.resourceId);
                setThumbnailUrl(thumbnailUrl);
                if (onChange) {
                    onChange([resource]);
                }
                onSuccess([resource], file);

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
            const isLt10M = file.size / 1024 / 1024 < 10;
            if (!isLt10M) {
                message.error("Video must be smaller than 10MB!");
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
            onChange(null);
        }
        setThumbnailUrl(null);
        message.success("Video removed successfully.");
    };

    return (
        <div>
            {fileList && fileList[0] ? (
                <div style={{ position: "relative" }}>
                    <video src={fileList[0]?.signedUrl} controls poster={thumbnailUrl ?? ""} style={{ width: "100%", height: "auto" }} />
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
                        <span style={{ color: "#1890ff", cursor: "pointer" }}>Tải lên một tập tin</span> hoặc kéo và thả
                    </p>
                    <p className="ant-upload-hint">MP4, MOV up to 10MB</p>
                </Dragger>
            )}
        </div>
    );
};

export default UploadVideo;
