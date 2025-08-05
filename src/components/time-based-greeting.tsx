"use client";

import { useState, useEffect } from 'react';
import { useReferral } from '@/hooks/use-referral';

export default function TimeBasedGreeting() {
  const [greeting, setGreeting] = useState("We Build the Future of");
  const referralCode = useReferral();

  useEffect(() => {
    const getGreeting = () => {
      const hour = new Date().getHours();
      let timeGreeting;
      if (hour < 12) {
        timeGreeting = "Good Morning";
      } else if (hour < 18) {
        timeGreeting = "Good Afternoon";
      } else {
        timeGreeting = "Good Evening";
      }
      
      if (referralCode) {
        const location = referralCode.charAt(0).toUpperCase() + referralCode.slice(1);
        return `${timeGreeting}, and a warm welcome to our friends from ${location}! Here's to the Future of`;
      }
      
      return `${timeGreeting}, Welcome to the Future of`;
    };
    setGreeting(getGreeting());
  }, [referralCode]);

  return <span>{greeting}</span>;
}
