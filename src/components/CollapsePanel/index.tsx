"use client";

import React, { useState } from 'react';
import { Card, Collapse, List, Button } from 'antd';
import { MinusOutlined, PlusOutlined, DownloadOutlined, FilePdfOutlined, FileWordOutlined } from '@ant-design/icons';

const { Panel } = Collapse;

export interface ICollapsePanelProps {
	panels: ICollapseData[];
}

interface ICollapseData {
	title: string;
	documents: IDocument[];
}

interface IDocument {
	title: string;
	description: string,
	fileSize: string,
	type: string
}

const CollapsePanel: React.FC<ICollapsePanelProps> = ({ panels }) => {
	const [activeKey, setActiveKey] = useState<string | string[]>([]);

	const handleCollapseChange = (key: string | string[]) => {
		setActiveKey(key);
	};

	const onDownLoadDocument = (e: React.MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
	};

	const getFileIcon = (type: string) => {
		switch (type) {
			case 'pdf':
				return <FilePdfOutlined style={{ color: 'red', fontSize: '24px' }} />;
			case 'doc':
				return <FileWordOutlined style={{ color: 'blue', fontSize: '24px' }} />;
			default:
				return null;
		}
	};

	return (
		<Collapse
			accordion
			activeKey={activeKey}
			onChange={handleCollapseChange}
			expandIcon={({ isActive }) =>
				isActive ? (
					<MinusOutlined style={{ color: 'green' }} />
				) : (
					<PlusOutlined style={{ color: 'green' }} />
				)
			}
			expandIconPosition='right'
			ghost
		>
			{panels.map((panel, index) => (
				<Panel
					header={panel.title}
					key={index.toString()}
					style={{ borderBottom: index !== panels.length - 1 ? 'solid 1px #ebebeb' : '' }}
				>
					<List
						itemLayout="horizontal"
						dataSource={panel.documents}
						renderItem={(item) => (
							<List.Item
								actions={[
									<Button
										type="link"
										icon={<DownloadOutlined />}
										href="#"
										key="download"
									/>,
								]}
								style={{
									backgroundColor: '#FFFFFF',
									borderRadius: '8px',
									marginBottom: '8px',
									//	border: '1px solid #d9d9d9'
								}}
							>
								<List.Item.Meta
									avatar={getFileIcon(item.type)}
									title={item.title}
									description={item.description || item.fileSize}
								/>
							</List.Item>
						)}
					/>
				</Panel>
			))}
		</Collapse>
	);
};

export default CollapsePanel;