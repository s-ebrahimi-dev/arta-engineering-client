import { useTranslation } from "react-i18next";
import { LayoutDashboard, ShieldCheck } from "lucide-react";

export default function AdminOverviewPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-8">
      {/* Page heading */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper">
          <LayoutDashboard size={17} />
          <span>ARTA ENGINEERING / ADMIN</span>
        </div>

        <h1 className="text-2xl font-bold text-brand-navy sm:text-3xl">
          {t("adminDashboard.overview.title")}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-brand-graphite/60">
          {t("adminDashboard.overview.description")}
        </p>
      </div>

      {/* Welcome panel */}
      <div className="rounded-2xl border border-brand-light-gray bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-copper">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-brand-navy">
              {t("adminDashboard.overview.welcome")}
            </h2>

            <p className="mt-2 text-sm leading-7 text-brand-graphite/60">
              {t("adminDashboard.overview.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
