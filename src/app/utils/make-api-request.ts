import { API_BASE_URL } from "@/common/constant";
import { ApiResponse } from "../interfaces/api-response/api-response";
import { ProblemDetails } from "../interfaces/api-response/prolem-details";

interface ApiRequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  headers?: HeadersInit;
  body?: BodyInit | null | undefined;
  queryParams?: Record<string, string>;
  pathParams?: Record<string, string>;
  timeout?: number;
  signal?: AbortSignal;
}

/**
 * Helper function to make API requests.
 *
 * @param endpoint - The API endpoint (relative to the base URL)
 * @param options - Optional configurations for the request
 * @returns A promise that resolves to the API response
 */
export const makeApiRequest = async <T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<ApiResponse<T>> => {
  const { method = "GET", headers = {}, body, queryParams } = options;

  // Construct the full URL with query parameters
  const baseUrl = API_BASE_URL || "";
  // console.log("baseUrl", baseUrl);
  const url = new URL(endpoint, baseUrl);

  if (queryParams) {
    Object.entries(queryParams).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });
  }

  // Set up headers
  const defaultHeaders: HeadersInit = {
    "Content-Type": "application/json",
    ...headers,
  };

  // Set up fetch options
  const fetchOptions: RequestInit = {
    method,
    headers: defaultHeaders,
    body: body ? JSON.stringify(body) : undefined,
  };

  try {
    const response = await fetch(url.toString(), fetchOptions);

    // Parse JSON response
    const data = await response.json();

    // Handle error responses
    if (!response.ok) {
      const problem: ProblemDetails = {
        title: response.statusText || "An error occurred",
        status: response.status,
        detail: data.detail || data.message || "Something went wrong",
      };
      return {
        error: -1,
        success: false,
        message: problem.detail,
        ...problem,
      };
    }

    return {
      error: 0,
      success: true,
      data,
      message: data.message || "Success",
    };
  } catch (error) {
    const problem: ProblemDetails = {
      title: "Internal Server Error",
      status: 500,
      detail: (error as Error).message || "An unknown error occurred",
    };
    return {
      error: -1,
      success: false,
      message: problem.detail,
      ...problem,
    };
  }
};
