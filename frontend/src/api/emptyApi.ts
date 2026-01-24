import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { RootState, AppDispatch } from "../store";
import { logout, setCredentials } from "../store/authSlice";

// const BASE_URL = env("EXPO_PUBLIC_API_BASE_URL")
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  timeout: 10000,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Try to refresh token
    const refreshToken = (api.getState() as RootState).auth.refreshToken;
    if (refreshToken) {
      const refreshResult = await baseQuery(
        {
          url: '/auth/refresh',
          method: 'POST',
          body: { refresh_token: refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        const data = refreshResult.data as { access_token: string; refresh_token: string };
        (api.dispatch as AppDispatch)(setCredentials(data));
        // Retry the original request
        result = await baseQuery(args, api, extraOptions);
      } else {
        // Refresh failed, logout
        (api.dispatch as AppDispatch)(logout());
      }
    } else {
      // No refresh token, logout
      (api.dispatch as AppDispatch)(logout());
    }
  }

  return result;
};

/**
 * Empty API for code generation with @rtk-query/codegen-openapi
 */
export const emptyApi = createApi({
  reducerPath: "techfestApi",
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({})
});