"use client";

import { ICategory } from "@/models/category";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import React from "react";
import { Modal, Spin } from "antd";
import { closeDoc, doneDoc, openDoc } from "@/action/docViewerSlice";
function Loading() {
    return (
        <div className={"w-full h-full min-h-[400px] flex justify-center items-center"} style={{ height: "calc(100vh - 125px)" }}>
            <Spin size="large" />
        </div>
    );
}

const ModelViewer = () => {
    const dispatch = useAppDispatch();
    const open = useSelector((state: RootState) => state.docViewer.open);
    const url = useSelector((state: RootState) => state.docViewer.url);
    const name = useSelector((state: RootState) => state.docViewer.name);
    const loading = useSelector((state: RootState) => state.docViewer.loading);
    const error = useSelector((state: RootState) => state.docViewer.error);

    const { t } = useAuth();
    // openDoc, closeDoc
    return (
        <React.Fragment>
            {url && url.length > 0 && (
                <Modal
                    open={open}
                    onCancel={() => {
                        dispatch(closeDoc());
                        // clearIntervalReload();
                        // loadingRef.current = false;
                    }}
                    onClose={() => {
                        dispatch(closeDoc());
                    }}
                    style={{ top: 20, minWidth: "400px", maxHeight: "calc(100vh - 80px)" }}
                    title={name}
                    footer=""
                    width={"calc(100vw - 300px)"}
                    height={"calc(100vh - 80px)"}
                >
                    {loading && <Loading />}
                    {error && <div>{error}</div>}
                    {!error && (
                        <iframe
                            src={url}
                            style={{
                                marginLeft: 10,
                                marginRight: 10,
                                width: "100%",
                                height: "calc(100vh - 125px)",
                                maxHeight: "calc(100vh - 125px)",
                                display: loading ? "none" : "block",
                            }}
                            onLoad={e => {
                                dispatch(
                                    doneDoc({
                                        url: url,
                                    }),
                                );
                                // clearIntervalReload();
                                // setLoading(false);
                                // loadingRef.current = false;
                                // console.log("inframeRef", inframeRef.current);
                            }}
                        ></iframe>
                    )}
                </Modal>
            )}
        </React.Fragment>
    );
};

export default ModelViewer;
