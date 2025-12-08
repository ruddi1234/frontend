// /services/enquiryService.ts
import { Enquiry } from '@/types/Enquiry';

const STORAGE_KEY = 'malik_enquiries';

export function saveEnquiry(payload: Enquiry): Enquiry {
  const enquiry: Enquiry = {
    ...payload,
    id: payload.id || `enq-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: payload.createdAt || new Date().toISOString(),
  };

  try {
    const existing = typeof window !== 'undefined' 
      ? window.localStorage.getItem(STORAGE_KEY) 
      : null;
    
    const enquiries: Enquiry[] = existing ? JSON.parse(existing) : [];
    enquiries.push(enquiry);

    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
    }

    return enquiry;
  } catch (error) {
    console.error('Error saving enquiry to localStorage:', error);
    throw error;
  }
}

export async function postEnquiry(payload: Enquiry): Promise<Response> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  if (!apiUrl) {
    throw new Error('NEXT_PUBLIC_API_URL is not set');
  }

  try {
    const response = await fetch(`${apiUrl}/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }

    return response;
  } catch (error) {
    console.error('Error posting enquiry to API:', error);
    // Fallback to localStorage
    saveEnquiry(payload);
    throw error;
  }
}

export function getEnquiries(): Enquiry[] {
  try {
    if (typeof window === 'undefined') {
      return [];
    }

    const data = window.localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading enquiries from localStorage:', error);
    return [];
  }
}

