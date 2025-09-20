import React from "react";
import { Helmet } from "react-helmet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/Tabs";
import { DoctorBrowser } from "../components/DoctorBrowser";
import { MyConsultations } from "../components/MyConsultations";
import { MySubscriptions } from "../components/MySubscriptions";
import { InjuryLog } from "../components/InjuryLog";
import { AiInjuryHelper } from "../components/AiInjuryHelper";
import { FinancialAidHelper } from "../components/FinancialAidHelper";
import { Stethoscope, MessageSquare, Heart, ClipboardPlus, Bot, Wallet } from "lucide-react";
import styles from "./injury.recovery.module.css";

export default function InjuryRecoveryPage() {
  return (
    <>
      <Helmet>
        <title>Injury Prevention & Recovery | One Nation, One Athlete</title>
        <meta
          name="description"
          content="Find doctors, manage consultations, track injuries, and get AI-powered recovery advice."
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <header className={styles.header}>
          <h1 className={styles.title}>Injury Prevention & Recovery</h1>
          <p className={styles.subtitle}>
            Your comprehensive hub for managing injuries and connecting with
            medical professionals.
          </p>
        </header>

        <Tabs defaultValue="doctors" className={styles.tabsContainer}>
          <TabsList className={styles.tabsList}>
            <TabsTrigger value="doctors">
              <Stethoscope size={16} />
              Find a Doctor
            </TabsTrigger>
            <TabsTrigger value="consultations">
              <MessageSquare size={16} />
              My Consultations
            </TabsTrigger>
            <TabsTrigger value="subscriptions">
              <Heart size={16} />
              My Subscriptions
            </TabsTrigger>
            <TabsTrigger value="log">
              <ClipboardPlus size={16} />
              Injury Log
            </TabsTrigger>
            <TabsTrigger value="ai-helper">
              <Bot size={16} />
              AI Helper
            </TabsTrigger>
            <TabsTrigger value="financial-aid">
              <Wallet size={16} />
              Financial Aid
            </TabsTrigger>
          </TabsList>

          <TabsContent value="doctors" className={styles.tabContent}>
            <DoctorBrowser />
          </TabsContent>
          <TabsContent value="consultations" className={styles.tabContent}>
            <MyConsultations />
          </TabsContent>
          <TabsContent value="subscriptions" className={styles.tabContent}>
            <MySubscriptions />
          </TabsContent>
          <TabsContent value="log" className={styles.tabContent}>
            <InjuryLog />
          </TabsContent>
          <TabsContent value="ai-helper" className={styles.tabContent}>
            <AiInjuryHelper />
          </TabsContent>
          <TabsContent value="financial-aid" className={styles.tabContent}>
            <FinancialAidHelper />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}