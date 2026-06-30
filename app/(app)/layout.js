import Sidebar from '@/components/Sidebar/Sidebar';
import Navbar from '@/components/Navbar/Navbar';
import styles from './layout.module.css';

export const metadata = {
  title: "E-Retail - Modern Retail Management",
};

export default function AppLayout({ children }) {
  return (
    <>
      <Sidebar />
      <Navbar />
      <main className={styles.main}>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </>
  );
}
