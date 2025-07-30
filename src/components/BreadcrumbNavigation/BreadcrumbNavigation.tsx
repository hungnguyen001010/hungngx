"use client";
import { Breadcrumb } from "antd";
import { ICategory } from "@/models/category";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";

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
    const { t, getLink } = useAuth();

    return (
        <Breadcrumb
            separator={
                <div className="h-full w-full flex-center">
                    <RightIcon />
                </div>
            }
        >
            <Breadcrumb.Item href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/")}>
                <span className="font-inter-body-2 text-[#142A6C]">{t("new.home")}</span>
            </Breadcrumb.Item>
            {category && category.parent && (
                <Breadcrumb.Item href={getLink(MAP_WEB_DOMAIN.CATEGORY, category.parent.slug)}>
                    <span className="font-inter-body-2 text-[#142A6C]">{category.parent.label}</span>
                </Breadcrumb.Item>
            )}
            {category && (
                <Breadcrumb.Item
                    href={getLink(category?.referenceType === "DESTINATION" ? MAP_WEB_DOMAIN.DESTINATION : MAP_WEB_DOMAIN.CATEGORY, category.slug)}
                >
                    <span className="font-inter-body-2 text-[#142A6C]">{category.label}</span>
                </Breadcrumb.Item>
            )}
        </Breadcrumb>
    );
};

export default BreadcrumbNavigation;
