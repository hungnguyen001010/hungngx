import { TemplateCustom } from "@/models/customSection";
import { getApiRequest } from "@/utils/make-api-request";

export interface TemplateResponse {
    templateHome: TemplateCustom;
}

export const getCustomBanner = async () => {
    const data = await getApiRequest<TemplateResponse>(`/template/home`, {
        next: {
            revalidate: 0,
        },
    });
    if (!data || !data.success || !data.data) {
        return null;
    }
    return data.data.templateHome;
};
