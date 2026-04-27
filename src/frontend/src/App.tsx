import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import LoginPage from "./pages/LoginPage";

// Lazy pages
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const VolunteersPage = lazy(() => import("./pages/VolunteersPage"));
const NewVolunteerPage = lazy(() => import("./pages/NewVolunteerPage"));
const TasksPage = lazy(() => import("./pages/TasksPage"));
const NewTaskPage = lazy(() => import("./pages/NewTaskPage"));
const MatchingPage = lazy(() => import("./pages/MatchingPage"));
const SurveysPage = lazy(() => import("./pages/SurveysPage"));
const NewSurveyPage = lazy(() => import("./pages/NewSurveyPage"));

function PageLoader() {
  return (
    <div className="space-y-4 p-6">
      <Skeleton className="h-8 w-64" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  );
}

// Auth guard HOC
function AuthenticatedLayout() {
  const { isAuthenticated, isInitializing } = useInternetIdentity();
  if (isInitializing) return <PageLoader />;
  if (!isAuthenticated) {
    throw redirect({ to: "/login" });
  }
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

// Routes
const rootRoute = createRootRoute();

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const authLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth",
  component: AuthenticatedLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
  component: () => null,
});

const dashboardRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <DashboardPage />
    </Suspense>
  ),
});

const volunteersRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/volunteers",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <VolunteersPage />
    </Suspense>
  ),
});

const newVolunteerRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/volunteers/new",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NewVolunteerPage />
    </Suspense>
  ),
});

const tasksRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/tasks",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <TasksPage />
    </Suspense>
  ),
});

const newTaskRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/tasks/new",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NewTaskPage />
    </Suspense>
  ),
});

const matchingRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/matching",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <MatchingPage />
    </Suspense>
  ),
});

const surveysRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/surveys",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SurveysPage />
    </Suspense>
  ),
});

const newSurveyRoute = createRoute({
  getParentRoute: () => authLayout,
  path: "/surveys/new",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NewSurveyPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  authLayout.addChildren([
    indexRoute,
    dashboardRoute,
    volunteersRoute,
    newVolunteerRoute,
    tasksRoute,
    newTaskRoute,
    matchingRoute,
    surveysRoute,
    newSurveyRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
