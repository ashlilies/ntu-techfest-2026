import { emptyApi as api } from "./emptyApi";
export const addTagTypes = [
  "Job Management",
  "Job Management (Admin)",
] as const;
const injectedRtkApi = api
  .enhanceEndpoints({
    addTagTypes,
  })
  .injectEndpoints({
    endpoints: (build) => ({
      aliveJobAliveGet: build.query<
        AliveJobAliveGetApiResponse,
        AliveJobAliveGetApiArg
      >({
        query: () => ({ url: `/job/alive` }),
        providesTags: ["Job Management"],
      }),
      aliveAdminJobAliveGet: build.query<
        AliveAdminJobAliveGetApiResponse,
        AliveAdminJobAliveGetApiArg
      >({
        query: () => ({ url: `/admin/job/alive` }),
        providesTags: ["Job Management (Admin)"],
      }),
    }),
    overrideExisting: false,
  });
export { injectedRtkApi as techfestApi };
export type AliveJobAliveGetApiResponse =
  /** status 200 Successful Response */ any;
export type AliveJobAliveGetApiArg = void;
export type AliveAdminJobAliveGetApiResponse =
  /** status 200 Successful Response */ any;
export type AliveAdminJobAliveGetApiArg = void;
export const {
  useAliveJobAliveGetQuery,
  useLazyAliveJobAliveGetQuery,
  useAliveAdminJobAliveGetQuery,
  useLazyAliveAdminJobAliveGetQuery,
} = injectedRtkApi;
