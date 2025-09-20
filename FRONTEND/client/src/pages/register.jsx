import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { OAuthButtonGroup } from "../components/OAuthButtonGroup";
import { Separator } from "../components/Separator";
import { EnhancedPasswordRegisterForm } from "../components/EnhancedPasswordRegisterForm";
import { useTranslation } from "../helpers/useTranslation";
import styles from "./register.module.css";

export default function RegisterPage() {
  const { t } = useTranslation();
  
  return (
    <>
      <Helmet>
        <title>{t("register.pageTitle")} | {t("app.name")}</title>
        <meta
          name="description"
          content={t("register.metaDescription")}
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <div className={styles.registerCard}>
          <div className={styles.header}>
            <h1 className={styles.title}>{t("register.title")}</h1>
            <p className={styles.subtitle}>
              {t("register.subtitle")}{" "}
              <Link to="/login" className={styles.link}>
                {t("register.loginLink")}
              </Link>
            </p>
          </div>

          <EnhancedPasswordRegisterForm />

          <div className={styles.separatorContainer}>
            <Separator />
            <span className={styles.separatorText}>{t("register.or")}</span>
            <Separator />
          </div>

          <OAuthButtonGroup />
        </div>
      </div>
    </>
  );
}