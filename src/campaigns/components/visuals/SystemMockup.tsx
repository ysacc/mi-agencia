import React from "react";
import { t } from "../../../lib/i18n";
import Icon from "../Icon";

/**
 * Composición del hero de "Sistemas a Medida": panel de control con módulos,
 * indicadores y tabla operativa.
 *
 * Los valores se representan como barras/placeholders: no se muestran cifras
 * porque serían datos inventados.
 */
const SystemMockup: React.FC = () => (
  <div
    className="cmp-mock cmp-mock-system"
    role="img"
    aria-label={t(
      "Panel de control a medida con módulos, indicadores y tabla de operaciones",
      "Custom dashboard with modules, metrics and operations table",
      "Individuelles Dashboard mit Modulen, Kennzahlen und Betriebstabelle",
    )}
  >
    <div className="cmp-window cmp-window-wide">
      <div className="cmp-window-bar">
        <span className="cmp-dot" />
        <span className="cmp-dot" />
        <span className="cmp-dot" />
        <span className="cmp-window-url">
          {t(
            "panel.tuempresa.com",
            "dashboard.yourcompany.com",
            "dashboard.ihrunternehmen.de",
          )}
        </span>
      </div>

      <div className="cmp-window-body cmp-dash">
        <aside className="cmp-dash-side">
          <span className="cmp-dash-side-item is-active">
            <Icon name="dashboard" size={16} />
            <em>{t("Resumen", "Overview", "Übersicht")}</em>
          </span>
          <span className="cmp-dash-side-item">
            <Icon name="users" size={16} />
            <em>{t("Clientes", "Customers", "Kunden")}</em>
          </span>
          <span className="cmp-dash-side-item">
            <Icon name="box" size={16} />
            <em>{t("Operaciones", "Operations", "Betrieb")}</em>
          </span>
          <span className="cmp-dash-side-item">
            <Icon name="shield" size={16} />
            <em>{t("Permisos", "Permissions", "Rechte")}</em>
          </span>
        </aside>

        <div className="cmp-dash-main">
          <div className="cmp-dash-kpis">
            {[
              t("Pendientes", "Pending", "Offen"),
              t("En proceso", "In progress", "In Arbeit"),
              t("Completado", "Completed", "Abgeschlossen"),
            ].map((label) => (
              <div className="cmp-kpi" key={label}>
                <span className="cmp-kpi-label">{label}</span>
                <span className="cmp-line cmp-line-sm" />
                <span className="cmp-kpi-bar">
                  <em />
                </span>
              </div>
            ))}
          </div>

          <div className="cmp-dash-chart" aria-hidden="true">
            {[38, 62, 45, 78, 56, 88, 70].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>

          <div className="cmp-dash-table">
            {[0, 1, 2].map((row) => (
              <div className="cmp-dash-row" key={row}>
                <span className="cmp-line cmp-line-xs" />
                <span className="cmp-line cmp-line-xs" />
                <span className="cmp-dash-state" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="cmp-auto-card">
      <Icon name="plug" size={18} />
      <div>
        <p className="cmp-auto-title">
          {t("Tarea automática", "Automated task", "Automatische Aufgabe")}
        </p>
        <p className="cmp-auto-text">
          {t(
            "Se ejecuta sin intervención manual",
            "Runs without manual intervention",
            "Läuft ohne manuelles Eingreifen",
          )}
        </p>
      </div>
    </div>
  </div>
);

export default SystemMockup;
