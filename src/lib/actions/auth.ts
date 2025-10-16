'use server';
import { redirect } from 'next/navigation';

// Create a server action that performs the redirection
export async function login() {
  redirect('/api/auth/signin/github');
}
