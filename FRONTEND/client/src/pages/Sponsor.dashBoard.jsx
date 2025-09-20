import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "../helpers/useTranslation";
import { SponsorDashboard } from "../components/SponsorDashboard";
import styles from "./sponsor.dashboard.module.css";

const SponsorDashboardPage = () => {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t("sponsor.pageTitle")} | {t("app.name")}</title>
        <meta
          name="description"
          content={t("sponsor.metaDescription")}
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <SponsorDashboard />
      </div>
    </>
  );
};

export default SponsorDashboardPage;