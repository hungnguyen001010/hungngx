/* eslint-disable @typescript-eslint/no-unused-expressions */
import React, { useEffect, useRef, useState } from "react";
import { CloseOutlined, LeftOutlined, RightOutlined, ZoomInOutlined, ZoomOutOutlined } from "@ant-design/icons";

type Props = {
    visible: boolean;
    images: { url: string; caption?: string }[];
    currentIndex: number;
    setCurrentIndex: (n: number) => void;
    onClose: () => void;
};

const ImageGallery: React.FC<Props> = ({ visible, images, currentIndex, setCurrentIndex, onClose }) => {
    const [zoomed, setZoomed] = useState(false);
    const overlayRef = useRef<HTMLDivElement | null>(null);
    const imgRef = useRef<HTMLImageElement | null>(null);
    const [isPortrait, setIsPortrait] = useState(false);
    const touchStartX = useRef<number | null>(null);
    const lastTap = useRef<number>(0);

    useEffect(() => {
        if (!visible) {
            setZoomed(false);
        }
    }, [visible, currentIndex]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (!visible) return;
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") setCurrentIndex((currentIndex - 1 + images.length) % images.length);
            if (e.key === "ArrowRight") setCurrentIndex((currentIndex + 1) % images.length);
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [visible, currentIndex, images.length, onClose, setCurrentIndex]);

    if (!visible || !images || images.length === 0) return null;

    const prev = (e?: React.MouseEvent | Event) => {
        e && (e as Event).stopPropagation?.();
        setZoomed(false);
        setCurrentIndex((currentIndex - 1 + images.length) % images.length);
    };

    const next = (e?: React.MouseEvent | Event) => {
        e && (e as Event).stopPropagation?.();
        setZoomed(false);
        setCurrentIndex((currentIndex + 1) % images.length);
    };

    const handleOverlayClick = (e: React.MouseEvent) => {
        // close only when clicking backdrop, not the image or controls
        if (e.target === overlayRef.current) onClose();
    };

    const handleDouble = (clientX?: number, clientY?: number) => {
        setZoomed(z => !z);
        // optionally set transform origin based on click point
        if (imgRef.current && clientX != null && clientY != null) {
            const rect = imgRef.current.getBoundingClientRect();
            const ox = ((clientX - rect.left) / rect.width) * 100;
            const oy = ((clientY - rect.top) / rect.height) * 100;
            imgRef.current.style.transformOrigin = `${ox}% ${oy}%`;
        }
    };

    const onImgClick = (e: React.MouseEvent) => {
        // detect double click via native dblclick handler as well; keep single click no-op
    };

    const onImgDouble = (e: React.MouseEvent) => {
        e.stopPropagation();
        handleDouble(e.clientX, e.clientY);
    };

    const onImgLoad = () => {
        if (!imgRef.current) return;
        const iw = imgRef.current.naturalWidth || imgRef.current.width;
        const ih = imgRef.current.naturalHeight || imgRef.current.height;
        setIsPortrait(ih > iw);
        // reset transform origin when image changes
        imgRef.current.style.transformOrigin = `50% 50%`;
    };

    const onTouchStart = (e: React.TouchEvent) => {
        if (e.touches && e.touches.length === 1) {
            touchStartX.current = e.touches[0].clientX;
        }
    };

    const onTouchEnd = (e: React.TouchEvent) => {
        const now = Date.now();
        const timeSince = now - lastTap.current;
        const touch = e.changedTouches && e.changedTouches[0];
        if (timeSince < 300 && timeSince > 0) {
            // double-tap
            handleDouble(touch?.clientX, touch?.clientY);
            lastTap.current = 0;
            return;
        }
        lastTap.current = now;

        if (!touchStartX.current || !touch) return;
        const dx = touch.clientX - touchStartX.current;
        if (Math.abs(dx) > 40) {
            if (dx > 0) prev(e.nativeEvent);
            else next(e.nativeEvent);
        }
        touchStartX.current = null;
    };

    const onWheel = (e: React.WheelEvent) => {
        if (zoomed) return; // ignore wheel when zoomed
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            if (e.deltaX > 0) next(e.nativeEvent);
            else prev(e.nativeEvent);
        }
    };

    return (
        <div
            ref={overlayRef}
            onClick={handleOverlayClick}
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.9)",
                zIndex: 9999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                touchAction: "none",
            }}
        >
            <button
                onClick={e => {
                    e.stopPropagation();
                    onClose();
                }}
                aria-label="close"
                style={{
                    position: "fixed",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    right: 12,
                    width: 40,
                    height: 40,
                    top: 12,
                    zIndex: 10001,
                    background: "rgba(0,0,0,0.5)",
                    border: "none",
                    color: "#fff",
                    padding: 8,
                    borderRadius: "100%",
                    cursor: "pointer",
                }}
            >
                <CloseOutlined style={{ fontSize: 18 }} />
            </button>

            {images.length > 1 && (
                <button
                    onClick={e => {
                        e.stopPropagation();
                        prev(e);
                    }}
                    aria-label="previous"
                    style={{
                        position: "fixed",
                        left: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 10001,
                        background: "rgba(0,0,0,0.4)",
                        border: "none",
                        color: "#fff",
                        padding: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        right: 12,
                        width: 40,
                        height: 40,
                        borderRadius: "100%",
                        cursor: "pointer",
                    }}
                >
                    <LeftOutlined style={{ fontSize: 20 }} />
                </button>
            )}

            <div
                onWheel={onWheel}
                style={{
                    maxWidth: "100%",
                    maxHeight: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                }}
            >
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
                    {images.length > 1 && (
                        <div
                            style={{
                                display: "flex",
                                gap: 8,
                                marginBottom: 18,
                                justifyContent: "center",
                                overflowX: "auto",
                                padding: "8px 0",
                                maxWidth: "90vw",
                            }}
                        >
                            {images.map((img, idx) => (
                                <img
                                    key={img.url + idx}
                                    src={img.url}
                                    alt={`thumb-${idx}`}
                                    onClick={e => {
                                        e.stopPropagation();
                                        setCurrentIndex(idx);
                                    }}
                                    style={{
                                        width: 60,
                                        height: 60,
                                        objectFit: "cover",
                                        borderRadius: 6,
                                        border: idx === currentIndex ? "2px solid #fff" : "2px solid transparent",
                                        boxShadow: idx === currentIndex ? "0 0 0 2px #1976d2" : "none",
                                        cursor: "pointer",
                                        opacity: idx === currentIndex ? 1 : 0.7,
                                        transition: "border 0.2s, box-shadow 0.2s, opacity 0.2s",
                                    }}
                                />
                            ))}
                        </div>
                    )}
                    <div
                        style={{
                            width: "80vw",
                            maxWidth: 900,
                            height: "70vh",
                            maxHeight: "70vh",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "rgba(0,0,0,0.9)",
                            borderRadius: 12,
                            overflow: "hidden",
                        }}
                    >
                        <img
                            ref={imgRef}
                            src={images[currentIndex].url}
                            alt={`img-${currentIndex}`}
                            onClick={onImgClick}
                            onDoubleClick={onImgDouble}
                            onLoad={onImgLoad}
                            onTouchStart={onTouchStart}
                            onTouchEnd={onTouchEnd}
                            style={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                width: "auto",
                                height: "auto",
                                transition: "transform 200ms ease",
                                transform: zoomed ? "scale(2)" : "scale(1)",
                                cursor: zoomed ? "zoom-out" : "zoom-in",
                                userSelect: "none",
                                touchAction: "none",
                                display: "block",
                                margin: "auto",
                            }}
                        />
                    </div>
                    {images[currentIndex].caption && images[currentIndex].caption.trim() !== "" && (
                        <div
                            style={{
                                color: "#fff",
                                textAlign: "center",
                                marginTop: 12,
                                fontSize: 16,
                                background: "rgba(0,0,0,0)",
                                padding: "6px 10px",
                                borderRadius: 8,
                                maxWidth: "100vw",
                                marginLeft: "auto",
                                marginRight: "auto",
                            }}
                            className="line-clamp-3"
                        >
                            {images[currentIndex].caption}
                        </div>
                    )}
                </div>
            </div>

            {images.length > 1 && (
                <button
                    onClick={e => {
                        e.stopPropagation();
                        next(e);
                    }}
                    aria-label="next"
                    style={{
                        position: "fixed",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 10001,
                        background: "rgba(0,0,0,0.4)",
                        border: "none",
                        color: "#fff",
                        padding: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 40,
                        height: 40,
                        borderRadius: "100%",
                        cursor: "pointer",
                    }}
                >
                    <RightOutlined style={{ fontSize: 20 }} />
                </button>
            )}

            <div
                style={{
                    position: "fixed",
                    top: 12,
                    left: 12,
                    zIndex: 10001,
                    color: "#fff",
                    fontSize: 14,
                    background: "rgba(0,0,0,0.4)",
                    padding: "6px 10px",
                    borderRadius: 8,
                }}
            >
                {currentIndex + 1} / {images.length}
            </div>
        </div>
    );
};

export default ImageGallery;
