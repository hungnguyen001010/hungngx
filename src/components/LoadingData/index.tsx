import { Spin } from "antd";

function LoadingData(props) {
    return (
        <div {...props} className={`flex-center w-full h-full ${props?.className}`}>
            <Spin spinning={true} size="large" />
        </div>
    );
}

export default LoadingData;
