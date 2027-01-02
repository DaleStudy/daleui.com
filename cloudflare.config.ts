import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "94480614a6df7731f1e4491bdac5c440",
  worker: {
    name: "daleui",
    compatibilityDate: "2026-05-11",
    assets: {
      notFoundHandling: "single-page-application",
      // 내부 링크와 같은 슬래시 없는 경로를 정규로 삼는다
      htmlHandling: "drop-trailing-slash",
    },
    domains: [
      // 운영 도메인이 미리보기도 받는다. 미리보기는 pr-<번호>.daleui.com 에 뜬다
      { hostname: "daleui.com", production: true, previews: true },
      "www.daleui.com",
    ],
    observability: { enabled: true },
  },
});
