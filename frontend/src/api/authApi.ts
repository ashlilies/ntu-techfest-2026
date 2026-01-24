import { emptyApi as api } from "./emptyApi";
export const addTagTypes = ["Authentication"] as const;
const injectedRtkApi = api
  .enhanceEndpoints({
    addTagTypes,
  })
  .injectEndpoints({
    endpoints: (build) => ({
      loginAuthTokenPost: build.mutation<
        LoginAuthTokenPostApiResponse,
        LoginAuthTokenPostApiArg
      >({
        query: (queryArg) => ({
          url: `/auth/token`,
          method: "POST",
          body: new URLSearchParams({
            grant_type: queryArg.bodyLoginAuthTokenPost.grant_type,
            username: queryArg.bodyLoginAuthTokenPost.username,
            password: queryArg.bodyLoginAuthTokenPost.password,
            ...(queryArg.bodyLoginAuthTokenPost.scope && { scope: queryArg.bodyLoginAuthTokenPost.scope }),
            ...(queryArg.bodyLoginAuthTokenPost.client_id && { client_id: queryArg.bodyLoginAuthTokenPost.client_id }),
            ...(queryArg.bodyLoginAuthTokenPost.client_secret && { client_secret: queryArg.bodyLoginAuthTokenPost.client_secret }),
          }),
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }),
        invalidatesTags: ["Authentication"],
      }),
      refreshTokenAuthRefreshPost: build.mutation<
        RefreshTokenAuthRefreshPostApiResponse,
        RefreshTokenAuthRefreshPostApiArg
      >({
        query: (queryArg) => ({
          url: `/auth/refresh`,
          method: "POST",
          body: queryArg.refreshRequest,
        }),
        invalidatesTags: ["Authentication"],
      }),
      registerAuthRegisterPost: build.mutation<
        RegisterAuthRegisterPostApiResponse,
        RegisterAuthRegisterPostApiArg
      >({
        query: (queryArg) => ({
          url: `/auth/register`,
          method: "POST",
          body: queryArg.registerPostBody,
        }),
        invalidatesTags: ["Authentication"],
      }),
      logoutAuthLogoutPost: build.mutation<
        LogoutAuthLogoutPostApiResponse,
        LogoutAuthLogoutPostApiArg
      >({
        query: (queryArg) => ({
          url: `/auth/logout`,
          method: "POST",
          body: queryArg.logoutRequest,
        }),
        invalidatesTags: ["Authentication"],
      }),
    }),
    overrideExisting: false,
  });
export { injectedRtkApi as techfestApi };
export type LoginAuthTokenPostApiResponse =
  /** status 200 Successful Response */ AuthTokenResponse | AuthMessageResponse;
export type LoginAuthTokenPostApiArg = {
  bodyLoginAuthTokenPost: BodyLoginAuthTokenPost;
};
export type RefreshTokenAuthRefreshPostApiResponse =
  /** status 200 Successful Response */ AuthTokenResponse;
export type RefreshTokenAuthRefreshPostApiArg = {
  refreshRequest: RefreshRequest;
};
export type RegisterAuthRegisterPostApiResponse =
  /** status 200 Successful Response */ AuthMessageResponse;
export type RegisterAuthRegisterPostApiArg = {
  registerPostBody: RegisterPostBody;
};
export type LogoutAuthLogoutPostApiResponse =
  /** status 200 Successful Response */ AuthMessageResponse;
export type LogoutAuthLogoutPostApiArg = {
  logoutRequest: LogoutRequest;
};
export type AuthTokenResponse = {
  access_token: string;
  refresh_token: string;
  token_type: string;
};
export type AuthMessageResponse = {
  message: string;
};
export type ValidationError = {
  loc: (string | number)[];
  msg: string;
  type: string;
};
export type HttpValidationError = {
  detail?: ValidationError[];
};
export type BodyLoginAuthTokenPost = {
  grant_type: string;
  username: string;
  password: string;
  scope?: string;
  client_id?: string | null;
  client_secret?: string | null;
};
export type RefreshRequest = {
  refresh_token: string;
};
export type RegisterPostBody = {
  full_name: string;
  email: string;
  password: string;
};
export type LogoutRequest = {
  refresh_token: string;
};
export const {
  useLoginAuthTokenPostMutation,
  useRefreshTokenAuthRefreshPostMutation,
  useRegisterAuthRegisterPostMutation,
  useLogoutAuthLogoutPostMutation,
} = injectedRtkApi;
