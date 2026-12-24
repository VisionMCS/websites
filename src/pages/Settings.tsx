import { brand, business, config, locales, site } from "@/content";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { localizedPath } from "@/content";
import { useCrm } from "@/components/crm/CrmProvider";

export function Settings() {
  const t = site.pages.settings;
  const { theme, dispatch } = useCrm();
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title={t.title} description={t.description} />

      <Card>
        <CardHeader>
          <CardTitle>{t.appearance}</CardTitle>
          <CardDescription>{t.appearanceNote}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            {business.themePresets.map((preset) => (
              <Button
                key={preset}
                variant={theme === preset ? "default" : "outline"}
                size="sm"
                onClick={() => dispatch({ type: "set-theme", theme: preset as "light" | "dark" })}
              >
                {preset === "dark" ? site.ui.themeDark : site.ui.themeLight}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t.languages}</CardTitle>
          <CardDescription>{t.languagesNote}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {locales.map((entry) => (
            <a key={entry.code} href={localizedPath(entry.code)}>
              <Badge variant={entry.code === config.defaultLocale ? "brand" : "outline"} className="cursor-pointer">
                {entry.label}
                {entry.code === config.defaultLocale ? " ★" : ""}
              </Badge>
            </a>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t.dataSection}</CardTitle>
          <CardDescription>{t.dataNote}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-ink-soft">
          <p>
            {t.pageSize}: <span className="font-medium">{business.pageSize}</span> — {t.pageSizeNote}
          </p>
          <div className="flex items-center gap-2 rounded-md bg-warning-soft px-3 py-2 text-warning">
            <Badge variant="warning">{t.demoModeLabel}</Badge>
            <span className="text-xs">{t.demoModeNote}</span>
          </div>
          <p className="text-xs text-muted">{t.resetDataNote}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => typeof window !== "undefined" && window.location.reload()}
          >
            {t.resetData}
          </Button>
        </CardContent>
      </Card>

      <p className="text-xs text-faint">
        {brand.legalName} · {brand.copyright}
      </p>
    </div>
  );
}
