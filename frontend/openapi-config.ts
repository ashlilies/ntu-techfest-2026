import type { ConfigFile } from "@rtk-query/codegen-openapi";

const OPENAPI_JSON = process.env.OPENAPI_JSON || "openapi.json";

const config: ConfigFile = {
  schemaFile: OPENAPI_JSON,
  apiFile: "./src/api/emptyApi.ts",
  apiImport: "emptyApi",
  outputFiles: {
    "./src/api/authApi.ts": {
      filterEndpoints: [/auth/i]
    },
    "./src/api/jobApi.ts": {
      filterEndpoints: [/job/i]
    },
    "./src/api/adminJobApi.ts": {
      filterEndpoints: [/admin\/job/i]
    },
  },
  exportName: "techfestApi",
  hooks: {
    queries: true,
    lazyQueries: true,
    mutations: true
  },
  tag: true
};

export default config;