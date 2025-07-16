import { API_ACTION_URL, API_VERSION } from "@/common/constant";

export const UploadUtils = {
    uploadFileWithXHR: ({
        endpoint,
        file,
        type,
        meta,
        onProgress,
    }: {
        endpoint: string;
        file: File;
        type: string;
        meta?: string;
        onProgress?: (percent: number) => void;
    }): Promise<any> => {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();

            const apiVersion = API_VERSION || "/api";
            const url = `${API_ACTION_URL}${apiVersion}${endpoint}`;

            const formData = new FormData();
            formData.append("file", file);
            formData.append("type", type);
            if (meta) {
                formData.append("meta", meta);
            }

            xhr.upload.onprogress = event => {
                if (event.lengthComputable && onProgress) {
                    const percent = Math.round((event.loaded / event.total) * 100);
                    onProgress(percent);
                }
            };

            //upload success
            xhr.onload = () => {
                try {
                    const res = JSON.parse(xhr.responseText);
                    if (xhr.status >= 200 && xhr.status < 300 && res?.error === 0 && res?.data?.resource) {
                        resolve(res.data.resource);
                    } else {
                        reject(res?.message || "Upload failed");
                    }
                } catch (err) {
                    reject("Invalid response format");
                }
            };

            // handle error upload
            xhr.onerror = () => {
                reject("Upload failed due to a network error");
            };

            xhr.open("POST", url, true);

            // send cookies to server
            xhr.withCredentials = true;

            xhr.send(formData);
        });
    },
};
