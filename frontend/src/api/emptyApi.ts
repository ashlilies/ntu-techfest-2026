import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import fetchBaseQueryWithReauth from "./baseQueryWithReauth";
import env from "@/utils/env";

// const BASE_URL = env("EXPO_PUBLIC_API_BASE_URL")
const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL!!;

/**
 * Empty API for code generation with @rtk-query/codegen-openapi
 */
export const emptyApi = createApi({
  reducerPath: "techfestApi",
  baseQuery: fetchBaseQueryWithReauth({
    baseUrl: BASE_URL,
    timeout: 10000,
}),
  endpoints: () => ({})
});