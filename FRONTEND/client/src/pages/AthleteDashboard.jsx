import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useQuery } from "@tanstack/react-query";
import { useAthleteProfile } from "../helpers/useAthleteProfile";
import { useShareableLink } from "../helpers/useShareableLink";
import { postAthleteShare } from "../endpoints/athlete/share_POST.schema";
import { AthleteProfileView } from "../components/AthleteProfileView";
import { AthleteProfileForm } from "../components/AthleteProfileForm";
import { AthleteDigitalCard } from "../components/AthleteDigitalCard";
import { QRCodeGenerator } from "../components/QRCodeGenerator";
import { AiTrainingAssistant } from "../components/AiTrainingAssistant";
import { SchemesSection } from "../components/SchemesSection";
import { EventsSection } from "../components/EventsSection";
import { TrainingVideos } from "../components/TrainingVideos";
import { MyCoach } from "../components/MyCoach";
import { MyStats } from "../components/MyStats";
import { DietSection } from "../components/DietSection";
import { Skeleton } from "../components/Skeleton";
import { Button } from "../components/Button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "../components/Sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/Dialog";
import { Edit, Video, UserCheck, BarChart2, Share2, Copy, QrCode } from "lucide-react";
import styles from "./athlete.dashboard.module.css";

const DashboardSkeleton = () => (
  <div className={styles.pageContainer}>
    <div className={styles.header}>
      <div className={styles.header}>
        <Skeleton style={{ width: '250px', height: '2.5rem' }} />
        <Skeleton style={{ width: '150px', height: '1.25rem', marginTop: 'var(--spacing-2)' }} />
      </div>
    </div>
    <main className={styles.mainContent}>
      <div className={styles.grid}>
        <div className={styles.profileCard}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
            <Skeleton style={{ width: '80px', height: '80px', borderRadius: '50%' }} />
            <div style={{ flex: 1 }}>
              <Skeleton style={{ width: '70%', height: '1.5rem' }} />
              <Skeleton style={{ width: '50%', height: '1rem', marginTop: 'var(--spacing-2)' }} />
            </div>
          </div>
          <Skeleton style={{ width: '100%', height: '1rem', marginTop: 'var(--spacing-6)' }} />
          <Skeleton style={{ width: '100%', height: '1rem', marginTop: 'var(--spacing-2)' }} />
          <Skeleton style={{ width: '80%', height: '1rem', marginTop: 'var(--spacing-2)' }} />
        </div>
        <div className={styles.card}>
          <Skeleton style={{ width: '60%', height: '1.5rem' }} />
          <Skeleton style={{ width: '100%', height: '1rem', marginTop: 'var(--spacing-4)' }} />
          <Skeleton style={{ width: '100%', height: '0.75rem', marginTop: 'var(--spacing-6)' }} />
        </div>
      </div>
    </main>
  </div>
);

export default function AthleteDashboardPage() {
  const { data: athleteData, isLoading, error } = useAthleteProfile();
  const [isEditSheetOpen, setIsEditSheetOpen] = useState(false);
  const [isTrainingVideosOpen, setIsTrainingVideosOpen] = useState(false);
  const [isMyCoachOpen, setIsMyCoachOpen] = useState(false);
  const [isMyStatsOpen, setIsMyStatsOpen] = useState(false);
  const [isDigitalCardOpen, setIsDigitalCardOpen] = useState(false);

  const { generateUrl, copyToClipboard, copyStatus } = useShareableLink();

  // React Query for generating shareable link
  const {
    data: shareData,
    isFetching: isGeneratingLink,
    error: shareError,
    refetch: generateShareLink,
  } = useQuery({
    queryKey: ["athlete", "shareLink"],
    queryFn: postAthleteShare,
    enabled: false, // Only run when explicitly triggered
  });

  const handleGenerateAndCopyLink = async () => {
    try {
      const result = await generateShareLink();
      if (result.data?.shareableUrl) {
        await copyToClipboard(result.data.shareableUrl);
      }
    } catch (error) {
      console.error("Failed to generate share link:", error);
    }
  };

  // Extract share token from shareable URL for AthleteDigitalCard
  const getShareToken = () => {
    if (shareData?.shareableUrl) {
      const url = new URL(shareData.shareableUrl);
      const pathParts = url.pathname.split('/');
      const publicIndex = pathParts.indexOf('public');
      if (publicIndex !== -1 && pathParts[publicIndex + 1]) {
        return pathParts[publicIndex + 1];
      }
    }
    return null;
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error || !athleteData || 'error' in athleteData) {
    return (
      <div className={styles.errorContainer}>
        <h2>Error Loading Profile</h2>
        <p>{error?.message || (athleteData && 'error' in athleteData && athleteData.error) || "An unknown error occurred."}</p>
      </div>
    );
  }

  const { displayName, profile } = athleteData;
  const shareToken = getShareToken();

  return (
    <>
      <Helmet>
        <title>Athlete Dashboard | One Nation, One Athlete</title>
        <meta name="description" content="Your personal dashboard to manage your training, profile, and career goals." />
      </Helmet>
      <div className={styles.pageContainer}>
        <header className={styles.header}>
          <div className={styles.header}>
            <h1 className={styles.title}>Welcome, {displayName}</h1>
            <p className={styles.subtitle}>Here's your performance and training overview.</p>
          </div>
          <Button onClick={() => setIsEditSheetOpen(true)}>
            <Edit size={16} /> Edit Profile
          </Button>
        </header>

        <main className={styles.mainContent}>
          <div className={styles.grid}>
            <div className={`${styles.card} ${styles.profileCard}`}>
              <AthleteProfileView athlete={athleteData} />
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Quick Access</h3>
              <div className={styles.quickAccessGrid}>
                <Button 
                  variant="secondary" 
                  className={styles.quickAccessButton}
                  onClick={() => setIsTrainingVideosOpen(true)}
                >
                  <Video size={16} /> Training Videos
                </Button>
                <Button 
                  variant="secondary" 
                  className={styles.quickAccessButton}
                  onClick={() => setIsMyCoachOpen(true)}
                >
                  <UserCheck size={16} /> My Coach
                </Button>
                <Button 
                  variant="secondary" 
                  className={styles.quickAccessButton}
                  onClick={() => setIsMyStatsOpen(true)}
                >
                  <BarChart2 size={16} /> My Stats
                </Button>
              </div>
            </div>
            <div className={`${styles.card} ${styles.digitalCardSection}`}>
              <h3 className={styles.cardTitle}>Share Digital Card</h3>
              <p className={styles.cardDescription}>
                Share your athlete profile with coaches, sponsors, or the community
              </p>
              <div className={styles.shareButtonGroup}>
                <Button 
                  onClick={handleGenerateAndCopyLink}
                  disabled={isGeneratingLink}
                  className={styles.copyLinkButton}
                >
                  {isGeneratingLink ? (
                    "Generating..."
                  ) : copyStatus === 'copied' ? (
                    <>
                      <Copy size={16} /> Link Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={16} /> Copy Link
                    </>
                  )}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsDigitalCardOpen(true)}
                >
                  <Share2 size={16} /> View & Share
                </Button>
              </div>
              {shareError && (
                <p className={styles.shareError}>
                  Failed to generate share link. Please try again.
                </p>
              )}
            </div>
            <div className={`${styles.card} ${styles.aiAssistantCard}`}>
              <AiTrainingAssistant />
            </div>
            <div className={styles.dietSection}>
              <DietSection />
            </div>
            <div className={styles.schemesSection}>
              <SchemesSection />
            </div>
            <div className={styles.eventsSection}>
              <EventsSection />
            </div>
          </div>
        </main>

        <Sheet open={isEditSheetOpen} onOpenChange={setIsEditSheetOpen}>
          <SheetContent side="right" className={styles.sheetContent}>
            <SheetHeader>
              <SheetTitle>Edit Your Profile</SheetTitle>
              <SheetDescription>
                Keep your information up to date to attract coaches and sponsors.
              </SheetDescription>
            </SheetHeader>
            <AthleteProfileForm
              initialData={profile}
              onSuccess={() => setIsEditSheetOpen(false)}
            />
          </SheetContent>
        </Sheet>

        <Dialog open={isTrainingVideosOpen} onOpenChange={setIsTrainingVideosOpen}>
          <DialogContent className={styles.dialogContent}>
            <DialogHeader>
              <DialogTitle>Training Videos</DialogTitle>
            </DialogHeader>
            <div className={styles.dialogScrollArea}>
              <TrainingVideos />
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={isMyCoachOpen} onOpenChange={setIsMyCoachOpen}>
          <DialogContent className={styles.dialogContent}>
            <DialogHeader>
              <DialogTitle>My Coach</DialogTitle>
            </DialogHeader>
            <div className={styles.dialogScrollArea}>
              <MyCoach />
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={isMyStatsOpen} onOpenChange={setIsMyStatsOpen}>
          <DialogContent className={styles.dialogContent}>
            <DialogHeader>
              <DialogTitle>My Stats</DialogTitle>
            </DialogHeader>
            <div className={styles.dialogScrollArea}>
              <MyStats />
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={isDigitalCardOpen} onOpenChange={setIsDigitalCardOpen}>
          <DialogContent className={styles.wideDialogContent}>
            <DialogHeader>
              <DialogTitle>Digital Athlete Card</DialogTitle>
            </DialogHeader>
            <div className={styles.digitalCardDialogContent}>
              <div className={styles.digitalCardPreview}>
                {shareToken ? (
                  <AthleteDigitalCard shareToken={shareToken} />
                ) : (
                  <div className={styles.generateLinkPrompt}>
                    <QrCode size={48} className={styles.qrPlaceholderIcon} />
                    <p>Generate a share link first to preview your digital card</p>
                    <Button onClick={handleGenerateAndCopyLink} disabled={isGeneratingLink}>
                      {isGeneratingLink ? "Generating..." : "Generate Link"}
                    </Button>
                  </div>
                )}
              </div>
              {shareData?.shareableUrl && (
                <div className={styles.qrCodeSection}>
                  <h4 className={styles.qrCodeTitle}>QR Code</h4>
                  <p className={styles.qrCodeDescription}>
                    Scan this QR code to quickly share your athlete profile
                  </p>
                  <QRCodeGenerator 
                    url={shareData.shareableUrl}
                    size={200}
                    className={styles.qrCode}
                  />
                  <div className={styles.shareActions}>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => copyToClipboard(shareData.shareableUrl)}
                      disabled={copyStatus === 'copied'}
                    >
                      {copyStatus === 'copied' ? 'Link Copied!' : 'Copy Link'}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}