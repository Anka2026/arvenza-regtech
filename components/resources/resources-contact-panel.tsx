"use client";

import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { Link } from "@/i18n/routing";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CONTACT_EMAIL = "info@ankasustainability.com";

/** No newsletter backend exists, so the panel routes to the team by email or the demo form. */
export function ResourcesContactPanel() {
  const t = useTranslations("resourcesPage.contact");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("emailSubject"))}`;

  return (
    <div className="resources-contact">
      <div className="resources-contact-icon" aria-hidden="true">
        <Mail className="h-5 w-5 text-[#7c3aed]" />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="resources-contact-title">{t("title")}</h2>
        <p className="resources-contact-desc">{t("description")}</p>
      </div>
      <div className="resources-contact-actions">
        <a href={mailto} className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full sm:w-auto")}>
          {t("emailCta")}
        </a>
        <Link href="/demo" className={cn(buttonVariants({ variant: "accent-outline", size: "lg" }), "w-full sm:w-auto")}>
          {t("demoCta")}
        </Link>
      </div>
    </div>
  );
}
