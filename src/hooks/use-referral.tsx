"use client";

import { useEffect, useState } from 'react';

const REFERRAL_KEY = 'referral_code';

export function useReferral(): string | null {
  const [referralCode, setReferralCode] = useState<string | null>(null);

  useEffect(() => {
    // This effect runs only on the client side
    const params = new URLSearchParams(window.location.search);
    const refFromUrl = params.get('ref');

    if (refFromUrl) {
      // If there's a ref code in the URL, store it and update state
      localStorage.setItem(REFERRAL_KEY, refFromUrl);
      setReferralCode(refFromUrl);
    } else {
      // Otherwise, try to get it from storage
      const storedRef = localStorage.getItem(REFERRAL_KEY);
      if (storedRef) {
        setReferralCode(storedRef);
      }
    }
  }, []);

  return referralCode;
}
