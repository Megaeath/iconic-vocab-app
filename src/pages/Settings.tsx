import React, { useState, useEffect } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonRange,
  IonToggle,
  IonButton,
  IonIcon,
  IonText,
  IonAlert
} from '@ionic/react';
import { 
  volumeHighOutline, 
  speedometerOutline, 
  trashOutline, 
  shieldCheckmarkOutline,
  cogOutline 
} from 'ionicons/icons';
import './Settings.css';

const Settings: React.FC = () => {
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [speechRate, setSpeechRate] = useState(1);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    const savedHaptics = localStorage.getItem('haptics_enabled');
    const savedRate = localStorage.getItem('speech_rate');
    
    if (savedHaptics !== null) setHapticsEnabled(savedHaptics === 'true');
    if (savedRate !== null) setSpeechRate(parseFloat(savedRate));
  }, []);

  const saveHaptics = (val: boolean) => {
    setHapticsEnabled(val);
    localStorage.setItem('haptics_enabled', val.toString());
  };

  const saveRate = (val: number) => {
    setSpeechRate(val);
    localStorage.setItem('speech_rate', val.toString());
  };

  const resetProgress = () => {
    localStorage.removeItem('lexy_stats');
    window.location.reload();
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="cyber-toolbar">
          <IonTitle>SYSTEM CONFIG</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="settings-content">
        <div className="cyber-settings-container">
          <div className="settings-header">
            <IonIcon icon={cogOutline} className="header-icon" />
            <h2>CORE PARAMETERS</h2>
            <p>Adjust neural interface behavior</p>
          </div>

          <IonList className="cyber-list">
            <div className="list-group-label">HAPTICS & AUDIO</div>
            <IonItem className="cyber-item">
              <IonIcon slot="start" icon={volumeHighOutline} className="item-icon" />
              <IonLabel>
                <h3>Tactile Feedback</h3>
                <p>Physical response on interaction</p>
              </IonLabel>
              <IonToggle 
                checked={hapticsEnabled} 
                onIonChange={e => saveHaptics(e.detail.checked)}
                className="cyber-toggle"
              />
            </IonItem>

            <div className="list-group-label">RECOVERY MODULE</div>
            <IonItem className="cyber-item no-border">
              <IonIcon slot="start" icon={speedometerOutline} className="item-icon" />
              <IonLabel>
                <h3>Neural Speech Rate</h3>
                <p>Response speed: {speechRate}x</p>
              </IonLabel>
            </IonItem>
            <div className="range-container">
              <IonRange 
                min={0.5} 
                max={2} 
                step={0.1} 
                value={speechRate}
                onIonChange={e => saveRate(e.detail.value as number)}
                className="cyber-range"
              >
                <IonLabel slot="start" style={{fontSize: '0.8rem'}}>0.5x</IonLabel>
                <IonLabel slot="end" style={{fontSize: '0.8rem'}}>2.0x</IonLabel>
              </IonRange>
            </div>

            <div className="list-group-label danger">DANGER ZONE</div>
            <div className="danger-button-container">
              <IonButton 
                fill="outline" 
                color="danger" 
                expand="block" 
                className="cyber-danger-button"
                onClick={() => setShowAlert(true)}
              >
                <IonIcon slot="start" icon={trashOutline} />
                PURGE ALL PROGRESS
              </IonButton>
            </div>
          </IonList>

          <div className="version-info">
            <IonIcon icon={shieldCheckmarkOutline} />
            LEXY FLOW OS v2.0.42
          </div>
        </div>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="PURGE CORE DATA?"
          message="This action will erase all streaks and mastery rankings. This cannot be undone."
          buttons={[
            { text: 'ABORT', role: 'cancel' },
            { text: 'CONFIRM PURGE', handler: resetProgress }
          ]}
          className="cyber-alert"
        />
      </IonContent>
    </IonPage>
  );
};

export default Settings;
