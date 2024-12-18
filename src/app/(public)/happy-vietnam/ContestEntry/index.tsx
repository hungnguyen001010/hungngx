import { Radio } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";

const ContestEntry = () => {
	const location = useLocation();

	const getValueFromPath = (path: string) => {
		if (path.includes('photo-contest')) return 'Ảnh';
		if (path.includes('video-contest')) return 'Video';
		if (path.includes('photo-album-contest')) return 'Bộ ảnh';
		return 'Ảnh'; // Default value
	};

	return (
		<div className="flex flex-col items-center">
			<Radio.Group defaultValue='Ảnh' value={getValueFromPath(location.pathname)} buttonStyle="solid">
				<Radio.Button value="Ảnh"><Link to='photo-contest'>Dự thi ảnh</Link></Radio.Button>
				<Radio.Button value="Video"><Link to='video-contest'>Dự thi video</Link></Radio.Button>
				<Radio.Button value="Bộ ảnh"><Link to='photo-album-contest'>Dự thi bộ ảnh</Link></Radio.Button>
			</Radio.Group>
			<Outlet />
		</div>
	);
};

export default ContestEntry;