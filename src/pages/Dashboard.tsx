import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonGrid, 
  IonRow, 
  IonCol, 
  IonCard, 
  IonCardHeader, 
  IonCardSubtitle, 
  IonCardTitle 
} from '@ionic/react';
import React, { useState, useEffect } from 'react';
import { getStats, UserStats } from '../utils/statsPersistence';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<UserStats>(getStats());

  useEffect(() => {
    // Refresh stats when page is viewed
    const interval = setInterval(() => {
      setStats(getStats());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const accuracy = stats.totalReviewed > 0 
    ? Math.round((stats.correctAnswers / stats.totalReviewed) * 100) 
    : 0;

  const getRank = (score: number) => {
    if (score < 50) return 'Novice Explorer';
    if (score < 200) return 'Vocab Specialist';
    if (score < 500) return 'Language Elite';
    return 'Vocab Legend';
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="header-toolbar">
          <IonTitle>INTELLIGENCE CENTER</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="dashboard-content">
        <div className="cyber-dashboard-container">
          <IonGrid>
            <IonRow>
              <IonCol size="12">
                <div className="rank-badge">
                  <div className="rank-label">CURRENT RANK</div>
                  <div className="rank-value">{getRank(stats.correctAnswers)}</div>
                </div>
              </IonCol>
            </IonRow>

            <IonRow>
              <IonCol size="6">
                <IonCard className="stats-card">
                  <IonCardHeader>
                    <IonCardSubtitle>Accuracy</IonCardSubtitle>
                    <IonCardTitle className="neon-cyan">{accuracy}%</IonCardTitle>
                  </IonCardHeader>
                </IonCard>
              </IonCol>
              <IonCol size="6">
                <IonCard className="stats-card">
                  <IonCardHeader>
                    <IonCardSubtitle>Streak</IonCardSubtitle>
                    <IonCardTitle className="neon-magenta">{stats.streak}</IonCardTitle>
                  </IonCardHeader>
                </IonCard>
              </IonCol>
            </IonRow>

            <IonRow>
              <IonCol size="12">
                <IonCard className="stats-card large">
                  <IonCardHeader>
                    <IonCardSubtitle>Words Mastered</IonCardSubtitle>
                    <IonCardTitle className="neon-gold">{stats.correctAnswers}</IonCardTitle>
                  </IonCardHeader>
                  <div className="stats-footer">
                    Total Reviewed: {stats.totalReviewed}
                  </div>
                </IonCard>
              </IonCol>
            </IonRow>
          </IonGrid>

          <div className="cyber-footer">
            <div className="scanline"></div>
            SYSTEM STABLE // SYNCING...
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;
