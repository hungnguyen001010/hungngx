"use client";
import { Breadcrumb } from "antd";
import { ICategory } from "@/models/category";

interface IBreadcrumbNavigationProps {
    category: ICategory;
}

function RightIcon() {
    return (
        <svg width={17} height={16} viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.266 3l5 5-5 5" stroke="gray" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

const BreadcrumbNavigation = ({ category }: { category: ICategory }) => {
    return (
        <Breadcrumb
            separator={
                <div className="h-full w-full flex-center">
                    <RightIcon />
                </div>
            }
        >
            <Breadcrumb.Item href="/">
                <span className="font-inter-body-2 text-[#142A6C]">Trang chủ</span>
            </Breadcrumb.Item>
            {category && category.parent && (
                <Breadcrumb.Item href={`/category/${category.parent.slug}`}>
                    <span className="font-inter-body-2 text-[#142A6C]">{category.parent.label}</span>
                </Breadcrumb.Item>
            )}
            {category && (
                <Breadcrumb.Item href={`/category/${category.slug}`}>
                    {" "}
                    <span className="font-inter-body-2 text-[#142A6C]">{category.label}</span>
                </Breadcrumb.Item>
            )}
        </Breadcrumb>
    );
};

export default BreadcrumbNavigation;
