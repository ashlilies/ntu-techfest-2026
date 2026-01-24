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
      getJobsJobJobsGet: build.query<
        GetJobsJobJobsGetApiResponse,
        GetJobsJobJobsGetApiArg
      >({
        query: () => ({ url: `/job/jobs` }),
        providesTags: ["Job Management"],
      }),
      getEmploymentTypesJobEmploymentTypesGet: build.query<
        GetEmploymentTypesJobEmploymentTypesGetApiResponse,
        GetEmploymentTypesJobEmploymentTypesGetApiArg
      >({
        query: () => ({ url: `/job/employment-types` }),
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
export type GetJobsJobJobsGetApiResponse =
  /** status 200 Successful Response */ JobSchema[];
export type GetJobsJobJobsGetApiArg = void;
export type GetEmploymentTypesJobEmploymentTypesGetApiResponse =
  /** status 200 Successful Response */ EnumType[];
export type GetEmploymentTypesJobEmploymentTypesGetApiArg = void;
export type AliveAdminJobAliveGetApiResponse =
  /** status 200 Successful Response */ any;
export type AliveAdminJobAliveGetApiArg = void;
export type EnumType = {
  id: number;
  name: string;
};
export type JobSchema = {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  salaryLower: number;
  salaryUpper: number;
  postedAt: string | null;
  workplaceModelId: number | null;
  employmentTypeId: number | null;
  salaryDesc: string | null;
  extJobId: string | null;
  jobLevel: string | null;
  experienceYears: number | null;
  category: string | null;
  applicationCount: number | null;
  closingDate: string | null;
  employmentType: EnumType | null;
};
export const {
  useAliveJobAliveGetQuery,
  useLazyAliveJobAliveGetQuery,
  useGetJobsJobJobsGetQuery,
  useLazyGetJobsJobJobsGetQuery,
  useGetEmploymentTypesJobEmploymentTypesGetQuery,
  useLazyGetEmploymentTypesJobEmploymentTypesGetQuery,
  useAliveAdminJobAliveGetQuery,
  useLazyAliveAdminJobAliveGetQuery,
} = injectedRtkApi;
