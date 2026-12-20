import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("./routes/root-redirect.tsx"),

  route(":locale", "./routes/locale-layout.tsx", [
    index("./pages/home.tsx"),

    route("about", "./pages/about.tsx"),
    route("industries", "./pages/industries.tsx"),
    route("projects", "./pages/projects.tsx"),
    route("services", "./pages/services.tsx"),
    route("projects/:slug", "./pages/project-detail.tsx"),
    route("contact", "./pages/contact.tsx"),

    route("products", "./pages/products.tsx"),
    route("products/:slug", "./pages/product-detail.tsx"),
    route("request-quote", "./pages/request-quote.tsx"),
    route("track-inquiry", "./pages/track-inquiry.tsx"),
    route(
      "admin/contact-inquiry-action",
      "./pages/admin-contact-inquiry-action.tsx",
    ),

    route(":section", "./components/shared/SectionPlaceholder.tsx"),
  ]),
  route("admin/login", "./pages/admin-login.tsx"),
  route("admin", "./layouts/admin-layout.tsx", [
    route("overview", "./pages/admin-overview.tsx"),

    route("quote-requests", "./pages/admin-quote-requests.tsx"),
    route("quote-requests/:id", "./pages/admin-quote-request-detail.tsx"),

    route("contact-inquiries", "./pages/admin-contact-inquiries.tsx"),
    route("contact-inquiries/:id", "./pages/admin-contact-inquiry-detail.tsx"),
  ]),
  route("*", "./pages/not-found.tsx"),
] satisfies RouteConfig;
