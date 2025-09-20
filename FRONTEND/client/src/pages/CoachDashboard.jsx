import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "../helpers/useTranslation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/Tabs";
import { CoachFindTalentsTab } from "../components/CoachFindTalentsTab";
import { CoachMyAthletesTab } from "../components/CoachMyAthletesTab";
import { CoachTrainingPlansTab } from "../components/CoachTrainingPlansTab";
import { CoachAnalyticsTab } from "../components/CoachAnalyticsTab";
import { useAuth } from "../helpers/useAuth";
import { Search, Users, ClipboardList, BarChart3 } from "lucide-react";
import styles from "./coach.dashboard.module.css";

export default function CoachDashboardPage() {
  const { authState } = useAuth();
  const { t } = useTranslation();
  const coachName =
    authState.type === "authenticated" ? authState.user.displayName : "Coach";

  return (
    <>
      <Helmet>
        <title>{t("coach.pageTitle")} | {t("app.name")}</title>
        <meta
          name="description"
          content={t("coach.metaDescription")}
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>{t("coach.welcome", { coachName })}</h1>
            <p className={styles.subtitle}>
              {t("coach.subtitle")}
            </p>
          </div>
        </header>

        <main className={styles.mainContent}>
          <Tabs defaultValue="find-talents" className={styles.tabsContainer}>
            <TabsList className={styles.tabsList}>
              <TabsTrigger value="find-talents">
                <Search size={16} /> {t("coach.tabs.findTalents")}
              </TabsTrigger>
              <TabsTrigger value="my-athletes">
                <Users size={16} /> {t("coach.tabs.myAthletes")}
              </TabsTrigger>
              <TabsTrigger value="training-plans">
                <ClipboardList size={16} /> {t("coach.tabs.trainingPlans")}
              </TabsTrigger>
              <TabsTrigger value="analytics">
                <BarChart3 size={16} /> {t("coach.tabs.analytics")}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="find-talents" className={styles.tabContent}>
              <CoachFindTalentsTab />
            </TabsContent>
            <TabsContent value="my-athletes" className={styles.tabContent}>
              <CoachMyAthletesTab />
            </TabsContent>
            <TabsContent value="training-plans" className={styles.tabContent}>
              <CoachTrainingPlansTab />
            </TabsContent>
            <TabsContent value="analytics" className={styles.tabContent}>
              <CoachAnalyticsTab />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  );
}