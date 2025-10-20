
'use client';
import LoginForm from '@/components/auth/LoginForm';
import Link from 'next/link';
import styles from './login.module.css';
import { login } from '@/lib/actions/auth';
import AuthDebug from '@/components/debug/AuthDebug';


export default function LoginPage() {
  return (
    <div className={styles.container}>
      <div className={styles.background}>
        <div className={`${styles.backgroundElement} ${styles.background1}`}></div>
        <div className={`${styles.backgroundElement} ${styles.background2}`}></div>
        <div className={`${styles.backgroundElement} ${styles.background3}`}></div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.glassCard}>
          <div className={styles.branding}>
            <div className={styles.brandIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 5h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 8h16a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
              </svg>
            </div>
            <h1 className={styles.title}>Welcome Back</h1>
            <p className={styles.subtitle}>Sign in to your dashboard</p>
          </div>
          

    
          
          <LoginForm />
          
          <div className={styles.signupLink}>
            <span>Don't have an account?</span>
            <Link href="/signup">Sign up</Link>
          </div>
          
          <div className="mt-4 text-center">
            <Link href="/" className="text-blue-400 hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}