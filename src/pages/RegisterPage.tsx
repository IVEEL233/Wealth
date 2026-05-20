import React from 'react';
import { Link } from 'react-router-dom';
import { SignUp } from '@clerk/clerk-react';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-app)] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md flex justify-start mb-4">
        <Link to="/" className="text-sm font-medium text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors flex items-center">
          &larr; Эхлэлийн нүүр рүү буцах
        </Link>
      </div>
      <SignUp routing="path" path="/register" signInUrl="/login" />
    </div>
  );
}
