import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonSpinner,
  IonIcon,
  createGesture,
  Gesture,
  GestureDetail,
  useIonViewWillEnter
} from '@ionic/react';
import { 
  flashOutline, 
  statsChartOutline, 
  volumeHighOutline,
  volumeMediumOutline 
} from 'ionicons/icons';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { saveStats } from '../utils/statsPersistence';
import './Home.css';

interface VocabItem {
  word: string;
  translation: string;
}

interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

const Home: React.FC = () => {
  const [vocabRows, setVocabRows] = useState<VocabItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDying, setIsDying] = useState(false);
  const [options, setOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const cardRef = useRef<HTMLDivElement>(null);
  const portalRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // TTS Function
  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const generateOptions = useCallback((currentIdx: number, rows: VocabItem[]) => {
    if (rows.length < 3) return [];
    
    const correct = rows[currentIdx];
    const distractors: VocabItem[] = [];
    
    while (distractors.length < 2) {
      const randomIdx = Math.floor(Math.random() * rows.length);
      if (randomIdx !== currentIdx && !distractors.find(d => d.word === rows[randomIdx].word)) {
        distractors.push(rows[randomIdx]);
      }
    }

    const allOptions: Option[] = [
      { id: 'A', text: correct.translation, isCorrect: true },
      { id: 'B', text: distractors[0].translation, isCorrect: false },
      { id: 'C', text: distractors[1].translation, isCorrect: false }
    ];

    // Shuffle options
    return allOptions.sort(() => Math.random() - 0.5).map((opt, idx) => ({
      ...opt,
      id: ['A', 'B', 'C'][idx]
    }));
  }, []);

  const loadNextWord = useCallback(() => {
    setCurrentIndex(prev => {
      const next = (prev + 1) % vocabRows.length;
      setOptions(generateOptions(next, vocabRows));
      return next;
    });
    if (cardRef.current) {
      cardRef.current.style.transition = 'none';
      cardRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
      setTimeout(() => {
        if (cardRef.current) cardRef.current.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      }, 50);
    }
  }, [vocabRows, generateOptions]);

  useEffect(() => {
    const loadVocab = async () => {
      try {
        console.log('Fetching vocab from: data/vocab.csv');
        const response = await fetch('data/vocab.csv');
        const text = await response.text();
        const lines = text.split('\n');
        const parsedData: VocabItem[] = lines
          .slice(1)
          .filter(line => line.trim() !== '')
          .map(line => {
            const [word, translation] = line.split(',');
            return { word: word?.trim(), translation: translation?.trim() };
          });
        
        setVocabRows(parsedData);
        setOptions(generateOptions(0, parsedData));
        setLoading(false);
      } catch (err: any) {
        console.error('Lexy Error Detailed:', err?.message || err);
        console.error('Lexy Error Object:', JSON.stringify(err));
        setError(`Intelligence link failed: ${err?.message || 'Unknown'}`);
        setLoading(false);
      }
    };
    loadVocab();
  }, [generateOptions]);

  const handleResult = (isCorrect: boolean) => {
    saveStats(isCorrect);
    setIsDying(true);
    
    setTimeout(() => {
      setIsDying(false);
      const nextIdx = (currentIndex + 1) % vocabRows.length;
      setCurrentIndex(nextIdx);
      setOptions(generateOptions(nextIdx, vocabRows));
    }, 600);
  };

  useEffect(() => {
    if (!cardRef.current || loading) return;

    const gesture: Gesture = createGesture({
      el: cardRef.current,
      threshold: 0,
      gestureName: 'card-drag',
      canStart: (ev) => {
        // Don't start drag if clicking the speak trigger
        return !(ev.event.target as HTMLElement).closest('.speak-trigger');
      },
      onStart: () => {
        if (cardRef.current) {
          cardRef.current.style.transition = 'none';
          cardRef.current.classList.add('grabbing');
        }
      },
      onMove: (ev: GestureDetail) => {
        if (cardRef.current) {
          cardRef.current.style.transform = `translate3d(${ev.deltaX}px, ${ev.deltaY}px, 0) rotate(${ev.deltaX / 20}deg) scale(1.05)`;
          
          // High performance hit testing (Zero-render)
          let foundPortalId: string | null = null;
          for (const id of ['A', 'B', 'C']) {
            const portal = portalRefs.current[id];
            if (portal) {
              const rect = portal.getBoundingClientRect();
              const dist = Math.sqrt(
                Math.pow(ev.currentX - (rect.left + rect.width / 2), 2) +
                Math.pow(ev.currentY - (rect.top + rect.height / 2), 2)
              );
              
              if (dist < 120) {
                foundPortalId = id;
                portal.classList.add('portal-active');
              } else {
                portal.classList.remove('portal-active');
              }
            }
          }
        }
      },
      onEnd: (ev: GestureDetail) => {
        // Cleanup all portal states
        for (const id of ['A', 'B', 'C']) {
          portalRefs.current[id]?.classList.remove('portal-active');
        }
        
        if (cardRef.current) cardRef.current.classList.remove('grabbing');
        
        let droppedId = null;
        for (const id of ['A', 'B', 'C']) {
          const portal = portalRefs.current[id];
          if (portal) {
            const rect = portal.getBoundingClientRect();
            const dist = Math.sqrt(
              Math.pow(ev.currentX - (rect.left + rect.width / 2), 2) +
              Math.pow(ev.currentY - (rect.top + rect.height / 2), 2)
            );
            if (dist < 120) droppedId = id;
          }
        }

        if (droppedId) {
          const selectedOption = options.find(o => o.id === droppedId);
          handleResult(!!selectedOption?.isCorrect);
        } else {
          if (cardRef.current) {
            cardRef.current.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            cardRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
          }
        }
      }
    });

    gesture.enable(true);
    return () => gesture.destroy();
  }, [loading, options]); // Stable dependencies

  if (loading) {
    return (
      <IonPage>
        <IonContent className="ion-text-center">
          <div className="center-flex">
            <IonSpinner name="crescent" color="primary" />
          </div>
        </IonContent>
      </IonPage>
    );
  }

  const currentItem = vocabRows[currentIndex];

  if (!currentItem && !loading) {
    return (
      <IonPage>
        <IonContent className="ion-text-center">
          <div className="center-flex" style={{ color: 'white', flexDirection: 'column' }}>
            <div style={{ marginBottom: '20px', fontSize: '1.2rem' }}>DATA UPLOAD FAILED</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }} onClick={() => window.location.reload()}>RETRY SYSTEM SYNC</div>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="header-toolbar">
          <IonTitle>LEXY CORE</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen forceOverscroll={false}>
        <div className="cyber-quiz-container">
          {/* Main Card */}
          <div 
            ref={(el) => { cardRef.current = el; }} 
            className={`portal-card ${isDying ? 'dying' : ''}`}
          >
            <div className="card-inner-glow"></div>
            <div 
              className="speak-trigger" 
              onClick={(e) => { e.stopPropagation(); speak(currentItem.word); }}
            >
              <IonIcon icon={volumeHighOutline} />
            </div>
            <div className="word-large" style={{ pointerEvents: 'none' }}>{currentItem?.word}</div>
            <div className="speak-hint" style={{ pointerEvents: 'none' }}>DRAG TO SOURCE PORTAL</div>
          </div>

          {/* Portals Grid */}
          <div className="portals-grid">
            {options.map(opt => (
              <div 
                key={opt.id}
                ref={el => { portalRefs.current[opt.id] = el; }}
                className="energy-portal"
                onClick={() => handleResult(opt.isCorrect)}
              >
                <div className="portal-ring">
                  <div className="portal-label">{opt.id}</div>
                </div>
                <div className="portal-text">{opt.text}</div>
              </div>
            ))}
          </div>

          <div className="drag-hint">
            <IonIcon icon={flashOutline} className="flicker" /> 
            DRAG CARD INTO CORRECT PORTAL
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
