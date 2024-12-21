import { Spin } from "antd";

function LoadingData(props) {
    return (
        <div {...props} className={`flex-center w-full h-full ${props?.className}`}>
            <Spin tip="Loading" size="large"></Spin>
        </div>
    );
}

export default LoadingData;
