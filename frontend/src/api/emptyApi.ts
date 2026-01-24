import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// const BASE_URL = env("EXPO_PUBLIC_API_BASE_URL")
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

/**
 * Empty API for code generation with @rtk-query/codegen-openapi
 */
export const emptyApi = createApi({
  reducerPath: "techfestApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    timeout: 10000,
  }),
  endpoints: () => ({})
});