import React from "react";
import { Modal } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

type Props = {
    visible: boolean;
    images: string[];
    currentIndex: number;
    setCurrentIndex: (n: number) => void;
    onClose: () => void;
};

const ImageGallery: React.FC<Props> = ({ visible, images, currentIndex, setCurrentIndex, onClose }) => {
    if (!images || images.length === 0) return null;

    const prev = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((currentIndex - 1 + images.length) % images.length);
    };

    const next = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIndex((currentIndex + 1) % images.length);
    };

    return (
        <Modal visible={visible} footer={null} onCancel={onClose} centered bodyStyle={{ padding: 0 }} width={900}>
            <div style={{ position: "relative", textAlign: "center", background: "#000" }}>
                <img
                    src={images[currentIndex]}
                    alt={`img-${currentIndex}`}
                    style={{ maxWidth: "100%", maxHeight: "80vh", margin: "0 auto", display: "block" }}
                />

                {images.length > 1 && (
                    <>
                        <button
                            aria-label="previous"
                            onClick={prev}
                            style={{
                                position: "absolute",
                                left: 8,
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(0,0,0,0.4)",
                                border: "none",
                                color: "#fff",
                                padding: 8,
                                borderRadius: 4,
                                cursor: "pointer",
                            }}
                        >
                            <LeftOutlined style={{ fontSize: 20 }} />
                        </button>
                        <button
                            aria-label="next"
                            onClick={next}
                            style={{
                                position: "absolute",
                                right: 8,
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(0,0,0,0.4)",
                                border: "none",
                                color: "#fff",
                                padding: 8,
                                borderRadius: 4,
                                cursor: "pointer",
                            }}
                        >
                            <RightOutlined style={{ fontSize: 20 }} />
                        </button>
                    </>
                )}
            </div>
        </Modal>
    );
};

export default ImageGallery;
