/// <reference types="vite/client" />

import {
  Outlet,
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import NotFoundComponent from "@/components/not-found";
import ErrorComponent from "@/components/error";
import { ThemeProvider, type Theme } from "@/components/theme-provider";
import appCss from "@/styles.css?url";
import type { ReactNode } from "react";
import { QueryClient } from "@tanstack/react-query";
import { getThemeServerFn } from "@/lib/theme";

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => {
    const title = "이름 - 설명";
    const description = "이름 - 설명을 찾아보세요.";
    const siteUrl =
      import.meta.env.VITE_BASE_FRONT_ORIGIN ||
      "https://main.d3u6tuprt8p2t2.amplifyapp.com";
    const ogImage = `${siteUrl}/og-image.png`;

    return {
      meta: [
        { charSet: "utf-8" },
        {
          name: "viewport",
          content:
            "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
        },
        { title },
        { name: "description", content: description },
        { name: "keywords", content: "이름, 설명" },
        { name: "author", content: "이름" },
        { name: "theme-color", content: "#000000" },
        { httpEquiv: "Accept-CH", content: "Sec-CH-Viewport-Width, Sec-CH-Width" },
        { httpEquiv: "Delegate-CH", content: "Sec-CH-Viewport-Width, Sec-CH-Width" },
        { property: "og:type", content: "website" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: siteUrl },
        { property: "og:image", content: ogImage },
        { property: "og:site_name", content: "이름" },
        { property: "og:locale", content: "ko_KR" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/favicon.ico" },
        { rel: "canonical", href: siteUrl },
      ],
    };
  },
  loader: () => getThemeServerFn(),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const data = Route.useLoaderData();
  return (
    <RootDocument theme={data}>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({
  children,
  theme,
}: Readonly<{ children: ReactNode; theme: Theme }>) {
  return (
    <html className={theme} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider theme={theme}>
          <div className="min-h-[calc(100dvh)] bg-background h-full flex flex-col">
            <main className="flex-1 h-full">{children}</main>
          </div>
          <Toaster />
          {/* <TanStackRouterDevtools /> */}
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
