import { createRouter as createReactRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { QueryClient } from "@tanstack/react-query";

export function createRouter() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  const router = createReactRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultStructuralSharing: true,
    defaultPreload: "intent",
    defaultPreloadDelay: 2000, // hover 후 preload까지  대기 시간(ms)<< 이거 설정안하면 스치기만 해도 데이터 로드됨
    defaultPreloadStaleTime: 10000, // preload 후 데이터가 fresh 상태로 유지되는 시간(ms)
    // defaultViewTransition: {
    //   types: ["slide-left"],
    // },
  });
  setupRouterSsrQueryIntegration({
    router,
    queryClient,
  });

  return router;
}

// TanStack Start requires this export
export function getRouter() {
  return createRouter();
}

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
