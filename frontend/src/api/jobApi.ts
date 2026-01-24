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
      applyToJobJobJobsJobIdApplyPost: build.mutation<
        ApplyToJobJobJobsJobIdApplyPostApiResponse,
        ApplyToJobJobJobsJobIdApplyPostApiArg
      >({
        query: (queryArg) => ({
          url: `/job/jobs/${queryArg.jobId}/apply`,
          method: "POST",
        }),
        invalidatesTags: ["Job Management"],
      }),
      getMyApplicationsJobApplicationsGet: build.query<
        GetMyApplicationsJobApplicationsGetApiResponse,
        GetMyApplicationsJobApplicationsGetApiArg
      >({
        query: () => ({ url: `/job/applications` }),
        providesTags: ["Job Management"],
      }),
      getResumeInfoJobResumeGet: build.query<
        GetResumeInfoJobResumeGetApiResponse,
        GetResumeInfoJobResumeGetApiArg
      >({
        query: () => ({ url: `/job/resume` }),
        providesTags: ["Job Management"],
      }),
      uploadResumeJobResumePost: build.mutation<
        UploadResumeJobResumePostApiResponse,
        UploadResumeJobResumePostApiArg
      >({
        query: (queryArg) => ({
          url: `/job/resume`,
          method: "POST",
          body: queryArg.bodyUploadResumeJobResumePost,
        }),
        invalidatesTags: ["Job Management"],
      }),
      downloadResumeJobResumeDownloadGet: build.query<
        DownloadResumeJobResumeDownloadGetApiResponse,
        DownloadResumeJobResumeDownloadGetApiArg
      >({
        query: () => ({ url: `/job/resume/download` }),
        providesTags: ["Job Management"],
      }),
      matchResumeToJobJobJobsJobIdMatchPost: build.mutation<
        MatchResumeToJobJobJobsJobIdMatchPostApiResponse,
        MatchResumeToJobJobJobsJobIdMatchPostApiArg
      >({
        query: (queryArg) => ({
          url: `/job/jobs/${queryArg.jobId}/match`,
          method: "POST",
        }),
        invalidatesTags: ["Job Management"],
      }),
      aliveAdminJobAliveGet: build.query<
        AliveAdminJobAliveGetApiResponse,
        AliveAdminJobAliveGetApiArg
      >({
        query: () => ({ url: `/admin/job/alive` }),
        providesTags: ["Job Management (Admin)"],
      }),
      decideApplicationAdminJobApplicationsUserIdJobIdPatch: build.mutation<
        DecideApplicationAdminJobApplicationsUserIdJobIdPatchApiResponse,
        DecideApplicationAdminJobApplicationsUserIdJobIdPatchApiArg
      >({
        query: (queryArg) => ({
          url: `/admin/job/applications/${queryArg.userId}/${queryArg.jobId}`,
          method: "PATCH",
          body: queryArg.applicationDecision,
        }),
        invalidatesTags: ["Job Management (Admin)"],
      }),
      listApplicationsAdminJobApplicationsGet: build.query<
        ListApplicationsAdminJobApplicationsGetApiResponse,
        ListApplicationsAdminJobApplicationsGetApiArg
      >({
        query: () => ({ url: `/admin/job/applications` }),
        providesTags: ["Job Management (Admin)"],
      }),
    }),
    overrideExisting: false,
  });
export { injectedRtkApi as techfestApi };
export type AliveJobAliveGetApiResponse =
  /** status 200 Successful Response */ JobAliveResponse;
export type AliveJobAliveGetApiArg = void;
export type GetJobsJobJobsGetApiResponse =
  /** status 200 Successful Response */ JobSchema[];
export type GetJobsJobJobsGetApiArg = void;
export type GetEmploymentTypesJobEmploymentTypesGetApiResponse =
  /** status 200 Successful Response */ EnumType[];
export type GetEmploymentTypesJobEmploymentTypesGetApiArg = void;
export type ApplyToJobJobJobsJobIdApplyPostApiResponse =
  /** status 201 Successful Response */ JobApplicationSchema;
export type ApplyToJobJobJobsJobIdApplyPostApiArg = {
  jobId: number;
};
export type GetMyApplicationsJobApplicationsGetApiResponse =
  /** status 200 Successful Response */ JobApplicationSchema[];
export type GetMyApplicationsJobApplicationsGetApiArg = void;
export type GetResumeInfoJobResumeGetApiResponse =
  /** status 200 Successful Response */ JobResumeInfoResponse;
export type GetResumeInfoJobResumeGetApiArg = void;
export type UploadResumeJobResumePostApiResponse =
  /** status 201 Successful Response */ JobResumeUploadResponse;
export type UploadResumeJobResumePostApiArg = {
  bodyUploadResumeJobResumePost: BodyUploadResumeJobResumePost;
};
export type DownloadResumeJobResumeDownloadGetApiResponse =
  /** status 200 Successful Response */ JobResumeDownloadResponse;
export type DownloadResumeJobResumeDownloadGetApiArg = void;
export type MatchResumeToJobJobJobsJobIdMatchPostApiResponse =
  /** status 200 Successful Response */ JobMatchResponse;
export type MatchResumeToJobJobJobsJobIdMatchPostApiArg = {
  jobId: number;
};
export type AliveAdminJobAliveGetApiResponse =
  /** status 200 Successful Response */ AdminJobAliveResponse;
export type AliveAdminJobAliveGetApiArg = void;
export type DecideApplicationAdminJobApplicationsUserIdJobIdPatchApiResponse =
  /** status 200 Successful Response */ AdminJobApplicationSchema;
export type DecideApplicationAdminJobApplicationsUserIdJobIdPatchApiArg = {
  userId: number;
  jobId: number;
  applicationDecision: ApplicationDecision;
};
export type ListApplicationsAdminJobApplicationsGetApiResponse =
  /** status 200 Successful Response */ AdminJobApplicationSchema[];
export type ListApplicationsAdminJobApplicationsGetApiArg = void;
export type JobAliveResponse = {
  alive: boolean;
};
export type EnumType = {
  id: number;
  name: string;
};
export type JobRequirementsSchema = {
  id: number;
  jobId: number;
  description: string;
  timestamp: string;
  is_meet_requirement: boolean | null;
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
  jobRequirements: JobRequirementsSchema[] | null;
};
export type JobApplicationSchema = {
  userId: number;
  jobId: number;
  timestamp: string;
  status: boolean | null;
  interviewDt: string | null;
};
export type ValidationError = {
  loc: (string | number)[];
  msg: string;
  type: string;
};
export type HttpValidationError = {
  detail?: ValidationError[];
};
export type JobResumeInfoResponse = {
  filename: string;
  storedPath: string;
  uploadedAt: string;
};
export type JobResumeUploadResponse = {
  resumeId: string;
  filename: string;
  storedPath: string;
  uploadedAt: string;
};
export type BodyUploadResumeJobResumePost = {
  resume: Blob;
};
export type JobResumeDownloadResponse = {
  filename: string;
  storedPath: string;
  uploadedAt: string;
};
export type JobMatchResponse = {
  jobId: number;
  matchScore: number;
  hireScore: number;
  interestScore: number;
  timestamp: string;
};
export type AdminJobAliveResponse = {
  alive: boolean;
};
export type AdminJobApplicationSchema = {
  userId: number;
  jobId: number;
  timestamp: string;
  status: boolean | null;
  interviewDt: string | null;
};
export type ApplicationDecision = {
  status: boolean;
  interviewDt?: string | null;
};
export const {
  useAliveJobAliveGetQuery,
  useLazyAliveJobAliveGetQuery,
  useGetJobsJobJobsGetQuery,
  useLazyGetJobsJobJobsGetQuery,
  useGetEmploymentTypesJobEmploymentTypesGetQuery,
  useLazyGetEmploymentTypesJobEmploymentTypesGetQuery,
  useApplyToJobJobJobsJobIdApplyPostMutation,
  useGetMyApplicationsJobApplicationsGetQuery,
  useLazyGetMyApplicationsJobApplicationsGetQuery,
  useGetResumeInfoJobResumeGetQuery,
  useLazyGetResumeInfoJobResumeGetQuery,
  useUploadResumeJobResumePostMutation,
  useDownloadResumeJobResumeDownloadGetQuery,
  useLazyDownloadResumeJobResumeDownloadGetQuery,
  useMatchResumeToJobJobJobsJobIdMatchPostMutation,
  useAliveAdminJobAliveGetQuery,
  useLazyAliveAdminJobAliveGetQuery,
  useDecideApplicationAdminJobApplicationsUserIdJobIdPatchMutation,
  useListApplicationsAdminJobApplicationsGetQuery,
  useLazyListApplicationsAdminJobApplicationsGetQuery,
} = injectedRtkApi;
