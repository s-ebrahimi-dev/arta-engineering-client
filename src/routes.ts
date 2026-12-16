import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("./routes/root-redirect.tsx"),

  route(":locale", "./routes/locale-layout.tsx", [
    index("./pages/home.tsx"),

    route("about", "./pages/about.tsx"),
    route("industries", "./pages/industries.tsx"),
    route("projects", "./pages/projects.tsx"),

    route("projects/:slug", "./pages/project-detail.tsx"),

    route("products", "./pages/products.tsx"),
    route("products/:slug", "./pages/product-detail.tsx"),
    route('request-quote', './pages/request-quote.tsx'),
    route(":section", "./components/shared/SectionPlaceholder.tsx"),
  ]),

  route("*", "./pages/not-found.tsx"),
] satisfies RouteConfig;
