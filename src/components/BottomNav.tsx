import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Search, Bookmark, User } from "lucide-react";

export function BottomNav() {
  const router = useRouterState();
  const pathname = router.location.pathname;

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  const navItems = [
    {
      path: "/",
      icon: Home,
      label: "홈",
    },
    {
      path: "/search",
      icon: Search,
      label: "검색",
    },
    {
      path: "/bookmarks",
      icon: Bookmark,
      label: "북마크",
    },
    {
      path: "/me",
      icon: User,
      label: "마이",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border safe-area-inset-bottom">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-4 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center gap-1 transition-colors"
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                />
                <span
                  className={`text-xs font-medium transition-colors ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
