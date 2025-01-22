"use client";

import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Sidebar from "./components/Sidebar/Sidebar";
import HeroSection from "./components/HeroSection/HeroSection";
import Footer from "./components/Footer";
import { Col, Flex, Row } from "antd";
import LoadingData from "../../components/LoadingData";
import ErrorData from "../../components/ErrorData";
import { useEffect } from "react";
import { RootState, useAppDispatch } from "../../store/store";
import { useSelector } from "react-redux";
import { fetchSettingAsync } from "../../action/websettingSlice";

interface OriginalLayoutProps {
    children?: React.ReactNode;
    isShowHeroSection?: boolean;
}

const OriginalLayout = ({ children, isShowHeroSection = true }: OriginalLayoutProps) => {
    const dispatch = useAppDispatch();
    const { status } = useSelector((state: RootState) => state.webSetting);

    useEffect(() => {
        dispatch(fetchSettingAsync({}));
    }, [dispatch]);

    if (status === "loading") {
        return <LoadingData />;
    }

    if (status === "failed") {
        return <ErrorData />;
    }

    return (
        <Flex vertical>
            <Header vLang="vi" />
            <Navigation />
            {isShowHeroSection ? <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">{/* <HeroSection /> */}</div> : null}
            <Row wrap={false}>
                <Col flex="none">
                    <Sidebar isOpen={true} onClose={() => {}} />
                </Col>
                <Col flex="auto">
                    {children}
                    <Footer />
                </Col>
            </Row>
        </Flex>
    );
};

export default OriginalLayout;
