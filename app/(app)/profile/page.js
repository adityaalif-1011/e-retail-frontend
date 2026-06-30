'use client';

import { useState } from 'react';
import { User, Mail, Phone, Calendar, Shield, Store, Bell, Globe, DollarSign, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import Card from '@/components/Card/Card';
import Badge from '@/components/Badge/Badge';
import Button from '@/components/Button/Button';
import { userProfile } from '@/data';
import styles from './page.module.css';

export default function ProfilePage() {
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1000);
  };

  return (
    <div>
      <PageHeader title="Profile" subtitle="Manage your account settings" />

      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <Card>
            <div className={styles.profileHeader}>
              <div className={styles.avatar}>
                <span>{userProfile.name.charAt(0)}</span>
              </div>
              <div className={styles.profileInfo}>
                <h2 className={styles.profileName}>{userProfile.name}</h2>
                <p className={styles.profileRole}>{userProfile.role}</p>
                <Badge variant="success">Active</Badge>
              </div>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <Mail size={16} />
                <div>
                  <p className={styles.infoLabel}>Email</p>
                  <p className={styles.infoValue}>{userProfile.email}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Phone size={16} />
                <div>
                  <p className={styles.infoLabel}>Phone</p>
                  <p className={styles.infoValue}>{userProfile.phone}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Calendar size={16} />
                <div>
                  <p className={styles.infoLabel}>Joined</p>
                  <p className={styles.infoValue}>{userProfile.joinDate}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Shield size={16} />
                <div>
                  <p className={styles.infoLabel}>Role</p>
                  <p className={styles.infoValue}>{userProfile.role}</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Store size={16} />
                <div>
                  <p className={styles.infoLabel}>Store</p>
                  <p className={styles.infoValue}>{userProfile.store}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Bio">
            <p className={styles.bio}>{userProfile.bio}</p>
          </Card>
        </div>

        <div className={styles.rightCol}>
          <Card title="Preferences">
            <div className={styles.prefs}>
              <div className={styles.prefItem}>
                <Globe size={16} />
                <div className={styles.prefInfo}>
                  <p className={styles.prefLabel}>Language</p>
                  <p className={styles.prefValue}>{userProfile.preferences.language}</p>
                </div>
              </div>
              <div className={styles.prefItem}>
                <DollarSign size={16} />
                <div className={styles.prefInfo}>
                  <p className={styles.prefLabel}>Currency</p>
                  <p className={styles.prefValue}>{userProfile.preferences.currency}</p>
                </div>
              </div>
              <div className={styles.prefItem}>
                <Clock size={16} />
                <div className={styles.prefInfo}>
                  <p className={styles.prefLabel}>Date Format</p>
                  <p className={styles.prefValue}>{userProfile.preferences.dateFormat}</p>
                </div>
              </div>
              <div className={styles.prefItem}>
                <Bell size={16} />
                <div className={styles.prefInfo}>
                  <p className={styles.prefLabel}>Notifications</p>
                  <p className={styles.prefValue}>
                    {userProfile.preferences.notifications ? 'Enabled' : 'Disabled'}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Account Settings">
            <div className={styles.settingsList}>
              <div className={styles.settingItem}>
                <div>
                  <p className={styles.settingLabel}>Change Password</p>
                  <p className={styles.settingDesc}>Update your account password</p>
                </div>
                <Button variant="secondary" size="sm">Update</Button>
              </div>
              <div className={styles.settingItem}>
                <div>
                  <p className={styles.settingLabel}>Two-Factor Auth</p>
                  <p className={styles.settingDesc}>Add extra security to your account</p>
                </div>
                <Button variant="secondary" size="sm">Enable</Button>
              </div>
              <div className={styles.settingItem}>
                <div>
                  <p className={styles.settingLabel}>Email Notifications</p>
                  <p className={styles.settingDesc}>Receive email updates</p>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
            </div>
          </Card>

          <Button fullWidth onClick={handleSave} disabled={saving}>
            {saving ? 'Saved!' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}
