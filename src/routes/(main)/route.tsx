import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/(main)")({
  component: MainLayout,
});

function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
