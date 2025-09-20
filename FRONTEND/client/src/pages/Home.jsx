import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "../components/Button";
import { ArrowRight, ShieldCheck, Target, HeartPulse, Users, ExternalLink } from "lucide-react";
import { useTranslation } from "../helpers/useTranslation";
import styles from "./_index.module.css";

export default function IndexPage() {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Target size={32} className={styles.featureIcon} />,
      title: t("home.features.personalizedTraining.title"),
      description: t("home.features.personalizedTraining.description"),
    },
    {
      icon: <Users size={32} className={styles.featureIcon} />,
      title: t("home.features.coachSponsorDiscovery.title"),
      description: t("home.features.coachSponsorDiscovery.description"),
    },
    {
      icon: <HeartPulse size={32} className={styles.featureIcon} />,
      title: t("home.features.injuryPrevention.title"),
      description: t("home.features.injuryPrevention.description"),
      hasLink: true,
      linkTo: "/injury/recovery",
      linkText: t("home.features.injuryPrevention.linkText"),
    },
    {
      icon: <ShieldCheck size={32} className={styles.featureIcon} />,
      title: t("home.features.fairInclusive.title"),
      description: t("home.features.fairInclusive.description"),
    },
  ];
  return (
    <>
      <Helmet>
        <title>{t("home.pageTitle")}</title>
        <meta
          name="description"
          content={t("home.metaDescription")}
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <main className={styles.mainContent}>
          <section className={styles.hero}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>
                {t("home.hero.title")}
                <br />
                <span className={styles.heroSubtitle}>{t("home.hero.subtitle")}</span>
              </h1>
              <p className={styles.heroDescription}>
                {t("home.hero.description")}
              </p>
              <div className={styles.heroActions}>
                <Button asChild size="lg" className={styles.ctaButton}>
                  <Link to="/register">
                    {t("home.hero.joinButton")} <ArrowRight size={20} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className={styles.ctaButton}>
                  <Link to="/login">
                    {t("home.hero.loginButton")}
                  </Link>
                </Button>
              </div>
            </div>
            <div className={styles.heroImageContainer}>
              <img
                src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1470&auto=format&fit=crop"
                alt="Athlete running on a track"
                className={styles.heroImage}
              />
            </div>
          </section>

          <section className={styles.featuresSection}>
            <h2 className={styles.sectionTitle}>{t("home.features.sectionTitle")}</h2>
            <p className={styles.sectionSubtitle}>
              {t("home.features.sectionSubtitle")}
            </p>
            <div className={styles.featuresGrid}>
              {features.map((feature, index) => (
                <div key={index} className={styles.featureCard}>
                  {feature.icon}
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDescription}>{feature.description}</p>
                  {feature.hasLink && (
                    <Button asChild variant="outline" size="sm" className={styles.featureButton}>
                      <Link to={feature.linkTo}>
                        {feature.linkText} <ExternalLink size={14} />
                      </Link>
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}