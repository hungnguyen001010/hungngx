import { API_ACTION_URL, API_BASE_URL, API_VERSION } from "@/common/constant";
import { ApiResponse } from "../app/interfaces/api-response/api-response";
import { ProblemDetails } from "../app/interfaces/api-response/prolem-details";

interface ApiRequestOptions {
    method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
    headers?: HeadersInit;
    body?: BodyInit | null | undefined | unknown;
    queryParams?: Record<string, string>;
    pathParams?: Record<string, string>;
    timeout?: number;
    cache?: RequestCache;
    noCache?: boolean;
    next?: NextFetchRequestConfig | undefined;
    signal?: AbortSignal;
    vLang?: string;
    action?: boolean;
}

/**
 * Helper function to make API requests.
 *
 * @param endpoint - The API endpoint (relative to the base URL)
 * @param options - Optional configurations for the request
 * @returns A promise that resolves to the API response
 */
export const makeApiRequest = async <T>(endpoint: string, options: ApiRequestOptions = {}): Promise<ApiResponse<T>> => {
    const { method = "GET", headers = {}, body, queryParams, vLang, cache, noCache, action } = options;
    let { next } = options;

    if (process.env.NODE_ENV !== "development") {
        if (!cache && !next && !noCache) {
            next = {
                revalidate: 300,
            };
        }
    }

    // Construct the full URL with query parameters
    const baseUrl = action ? API_ACTION_URL : API_BASE_URL;
    const langeApi = !action && vLang && vLang != "vi" ? vLang + "" : "";
    const apiVersion = API_VERSION || "/api";
    const url = new URL(`${langeApi}${apiVersion}${endpoint}`, baseUrl);

    const isFormData = body && body instanceof FormData;

    if (queryParams) {
        Object.entries(queryParams).forEach(([key, value]) => {
            url.searchParams.append(key, value);
        });
    }

    // if (process.env.NODE_ENV === 'development') {
    //   if (typeof window !== 'undefined' && window) {
    //     const vnToken = localStorage.getItem('vietnam-token') || '';
    //     if (vnToken) {
    //       headers['Authorization'] = 'Bearer ' + vnToken;
    //     }
    //   }
    // }

    // Set up headers
    const defaultHeaders: HeadersInit = {
        ...headers,
    };

    if (!isFormData && !defaultHeaders["Content-Type"]) {
        defaultHeaders["Content-Type"] = "application/json";
    }

    // Set up fetch options
    const fetchOptions: RequestInit = {
        method,
        headers: defaultHeaders,
        body: body ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
        credentials: "include",
        cache: cache,
        mode: "cors",
        next: next,
    };
    const starTime = new Date().getTime();

    try {
        if (typeof window === "undefined") {
            // console.log(starTime, 0, 'start url', url.toString());
        }
        const response = await fetch(url.toString(), fetchOptions);
        const end = new Date().getTime();
        if (process.env.NODE_ENV === "development" || (typeof window === "undefined" && end - starTime > 600)) {
            console.log(starTime, end - starTime, "success url", url.toString());
        }

        // Parse JSON response
        const data = await response.json();

        // Handle error responses
        if (!response.ok || !data) {
            const problem: ProblemDetails = {
                title: response.statusText || "An error occurred",
                status: response.status,
                detail: data.detail || data.message || "Something went wrong",
            };
            return {
                success: false,
                error: -1,
                message: data.message || data.error || response.statusText || "Something went wrong",
            };
        }

        return {
            success: true,
            error: data.error,
            data: data.data,
            message: data.message || "Success",
        };
    } catch (error) {
        const problem: ProblemDetails = {
            title: "Internal Server Error",
            status: 500,
            detail: (error as Error).message || "An unknown error occurred",
        };
        console.log(starTime, new Date().getTime() - starTime, "error url", url.toString());

        return {
            success: false,
            error: -1,
            message: (error as Error).message || "Internal Server Error",
        };
    }
};

export const getApiRequest = async <T>(endpoint: string, options: ApiRequestOptions = {}): Promise<ApiResponse<T>> => {
    return makeApiRequest(endpoint, { ...options, method: "GET" });
};

export const postApiRequest = async <T>(endpoint: string, options: ApiRequestOptions = {}): Promise<ApiResponse<T>> => {
    return makeApiRequest(endpoint, { ...options, method: "POST" });
};

export const deleteApiRequest = async <T>(endpoint: string, options: ApiRequestOptions = {}): Promise<ApiResponse<T>> => {
    return makeApiRequest(endpoint, { ...options, method: "DELETE" });
};
