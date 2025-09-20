import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "../helpers/useTranslation";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/Tabs";
import { AdminUsersTab } from "../components/AdminUsersTab";
import { AdminAnalyticsTab } from "../components/AdminAnalyticsTab";
import { AdminDoctorsTab } from "../components/AdminDoctorsTab";
import { AdminSponsorshipsTab } from "../components/AdminSponsorshipsTab";
import { AdminEquipmentTab } from "../components/AdminEquipmentTab";
import {
  Users,
  BarChart3,
  Stethoscope,
  Handshake,
  Dumbbell,
} from "lucide-react";
import styles from "./admin.dashboard.module.css";

export default function AdminDashboardPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t("admin.pageTitle")} | {t("app.name")}</title>
        <meta
          name="description"
          content={t("admin.metaDescription")}
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>{t("admin.title")}</h1>
            <p className={styles.subtitle}>
              {t("admin.subtitle")}
            </p>
          </div>
        </header>

        <main className={styles.mainContent}>
          <Tabs defaultValue="analytics" className={styles.tabsContainer}>
            <TabsList className={styles.tabsList}>
              <TabsTrigger value="analytics">
                <BarChart3 size={16} /> {t("admin.tabs.analytics")}
              </TabsTrigger>
              <TabsTrigger value="users">
                <Users size={16} /> {t("admin.tabs.users")}
              </TabsTrigger>
              <TabsTrigger value="doctors">
                <Stethoscope size={16} /> {t("admin.tabs.doctors")}
              </TabsTrigger>
              <TabsTrigger value="sponsorships">
                <Handshake size={16} /> {t("admin.tabs.sponsorships")}
              </TabsTrigger>
              <TabsTrigger value="equipment">
                <Dumbbell size={16} /> {t("admin.tabs.equipment")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="analytics" className={styles.tabContent}>
              <AdminAnalyticsTab />
            </TabsContent>
            <TabsContent value="users" className={styles.tabContent}>
              <AdminUsersTab />
            </TabsContent>
            <TabsContent value="doctors" className={styles.tabContent}>
              <AdminDoctorsTab />
            </TabsContent>
            <TabsContent value="sponsorships" className={styles.tabContent}>
              <AdminSponsorshipsTab />
            </TabsContent>
            <TabsContent value="equipment" className={styles.tabContent}>
              <AdminEquipmentTab />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  );
}