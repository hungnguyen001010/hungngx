"use client";

import { Col, Row, Typography } from "antd";
import React from "react";

interface IImageWithTextForwardProps {
	thumbnail: string;
	title: string;
}

const ImageWithTextForward: React.FC<IImageWithTextForwardProps> = ({ thumbnail, title }) => {
	return (
		<div className="hover:shadow-lg bg-transparent h-72 relative rounded-md overflow-hidden">
			<img
				alt="thumbnail"
				src={thumbnail}
				className="w-full h-full object-cover opacity-80"
			/>
			<div className="absolute bottom-0 w-full text-white text-xs font-bold bg-opacity-50 p-2">
				{title}
			</div>
		</div>
	);
};

export default ImageWithTextForward;