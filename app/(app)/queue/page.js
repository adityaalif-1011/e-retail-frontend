'use client';

import { useState, useEffect } from 'react';
import { Clock, User, ArrowRight, ClipboardList } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import Badge from '@/components/Badge/Badge';
import { queueItems as initialQueue } from '@/data';
import styles from './page.module.css';

export default function QueuePage() {
  const [queue, setQueue] = useState(initialQueue);

  useEffect(() => {
    const timer = setInterval(() => {
      setQueue((prev) => {
        const idx = prev.findIndex((item) => item.status === 'serving');
        if (idx >= 0) {
          const newQueue = [...prev];
          newQueue[idx] = { ...newQueue[idx], status: 'completed' };
          const next = newQueue.find((item) => item.status === 'waiting');
          if (next) {
            const nextIdx = newQueue.indexOf(next);
            newQueue[nextIdx] = { ...newQueue[nextIdx], status: 'serving' };
          }
          return newQueue;
        }
        return prev;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const current = queue.find((item) => item.status === 'serving');
  const waiting = queue.filter((item) => item.status === 'waiting');
  const completed = queue.filter((item) => item.status === 'completed');

  return (
    <div>
      <PageHeader title="Queue Monitor" subtitle="Real-time queue management" />

      <div className={styles.grid}>
        <div className={styles.currentSection}>
          <div className={styles.currentLabel}>
            <ClipboardList size={20} />
            Now Serving
          </div>
          {current ? (
            <div className={styles.currentCard}>
              <div className={styles.currentNumber}>{current.number}</div>
              <div className={styles.currentInfo}>
                <p className={styles.currentName}>{current.customer}</p>
                <p className={styles.currentService}>{current.service}</p>
              </div>
              <div className={styles.currentTimer}>
                <Clock size={16} />
                <span>{current.startTime} - {current.estimatedTime}</span>
              </div>
            </div>
          ) : (
            <div className={styles.noCurrent}>No active queue</div>
          )}
        </div>

        <div className={styles.statsSection}>
          <div className={styles.statCard}>
            <span className={styles.statNum}>{waiting.length}</span>
            <span className={styles.statLabel}>Waiting</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNum}>{completed.length}</span>
            <span className={styles.statLabel}>Completed</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNum}>{queue.length}</span>
            <span className={styles.statLabel}>Total Today</span>
          </div>
        </div>
      </div>

      <div className={styles.waitingSection}>
        <h3 className={styles.waitingTitle}>
          Waiting Queue ({waiting.length})
        </h3>
        <div className={styles.waitingList}>
          {waiting.length === 0 ? (
            <p className={styles.emptyQueue}>No customers in queue</p>
          ) : (
            waiting.map((item) => (
              <div key={item.id} className={styles.waitingCard}>
                <div className={styles.waitingNum}>{item.number}</div>
                <div className={styles.waitingInfo}>
                  <p className={styles.waitingName}>
                    <User size={14} />
                    {item.customer}
                  </p>
                  <Badge variant="default">{item.service}</Badge>
                </div>
                <div className={styles.waitingTime}>
                  <Clock size={14} />
                  {item.estimatedTime}
                </div>
                <ArrowRight size={16} className={styles.waitingArrow} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
