import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ClerkProvider } from '@clerk/clerk-react';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db } from './lib/firebase.ts';

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || "pk_test_aG9wZWZ1bC1rcmlsbC00Ni5jbGVyay5hY2NvdW50cy5kZXYk";

if (!publishableKey) {
  console.warn("Missing Clerk Publishable Key - auth will not work");
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {publishableKey ? (
      <ClerkProvider publishableKey={publishableKey} signInFallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/dashboard">
        <App />
      </ClerkProvider>
    ) : (
      <div style={{ padding: '2rem', textAlign: 'center', fontFamily: 'sans-serif', color: 'white', backgroundColor: '#09090b', minHeight: '100vh' }}>
        <h2>Authentication Configuration Missing</h2>
        <p>Please add VITE_CLERK_PUBLISHABLE_KEY to your environment variables to enable authentication.</p>
        <p>You can get this key from your <a href="https://clerk.com" style={{color: '#6366f1'}}>Clerk.com</a> dashboard.</p>
      </div>
    )}
  </StrictMode>,
);
