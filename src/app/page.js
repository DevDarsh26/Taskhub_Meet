"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import Loader from "@/app/components/Loader";
import Header from "@/app/components/Header";
import MeetingActions from "@/app/components/MeetingActions";
import MeetingFeature from "@/app/components/MeetingFeature";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const {data:session, status} = useSession();


  
  
  useEffect(()=>{
    if(status === "authenticated"){
      setIsLoading(false);
      const hasShownWelcome = localStorage.getItem("hasShownWelcome");

      if(!hasShownWelcome){
        toast.success(`Welcome back! ${session.user?.name}!`)
        localStorage.setItem("hasShownWelcome", "true");
      }
    }else if(status === "unauthenticated"){
      setIsLoading(false);
    }
  }, [status, session]);

  if(isLoading){
    return <Loader />
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center px-4 pt-16">
        {/* Hero Section */}
        <section className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 py-10">
          <div className="flex-1 flex flex-col items-start justify-center">
            <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
              Meet. Collaborate. Succeed.
            </h1>
            <p className="text-lg md:text-2xl text-gray-700 dark:text-gray-200 mb-8">
              TH-Meet is your modern, secure, and high-quality video meeting platform.<br className="hidden md:block" /> Host, join, and collaborate with ease—anytime, anywhere.
            </p>
            <div className="flex gap-4 flex-wrap">
              <MeetingActions />
              <a href="#features" className="inline-block px-4 py-2 md:px-6 md:py-3 rounded-lg bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 transition text-base md:text-lg">Learn More</a>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center w-full h-64 md:h-80">
            {/* Abstract SVG illustration */}
            <div className="w-full h-full flex items-center justify-center">
              <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-xs md:max-w-md">
                <ellipse cx="200" cy="150" rx="180" ry="90" fill="#a5b4fc" fillOpacity="0.3" />
                <ellipse cx="200" cy="150" rx="120" ry="60" fill="#c4b5fd" fillOpacity="0.5" />
                <ellipse cx="200" cy="150" rx="60" ry="30" fill="#818cf8" fillOpacity="0.7" />
                <circle cx="200" cy="150" r="18" fill="#6366f1" />
                <rect x="170" y="120" width="60" height="60" rx="16" fill="#f472b6" fillOpacity="0.7" />
                <rect x="190" y="140" width="20" height="20" rx="6" fill="#fbbf24" fillOpacity="0.8" />
              </svg>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full max-w-6xl mx-auto py-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900 dark:text-white">Why Choose TH-Meet?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center border border-gray-100 dark:border-gray-700 transition hover:scale-105 hover:shadow-2xl">
              <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 text-white text-3xl">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-7.5A2.25 2.25 0 003.75 5.25v13.5A2.25 2.25 0 006 21h7.5a2.25 2.25 0 002.25-2.25V15m3-6v6m0 0l-3-3m3 3l-3 3" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-blue-700 dark:text-blue-300">HD Video Quality</h3>
                <p className="text-gray-600 dark:text-gray-300">Crystal clear video calls with adaptive streaming and noise reduction.</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center border border-gray-100 dark:border-gray-700 transition hover:scale-105 hover:shadow-2xl">
              <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-purple-700 text-white text-3xl">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-7.5A2.25 2.25 0 003.75 5.25v13.5A2.25 2.25 0 006 21h7.5a2.25 2.25 0 002.25-2.25V15m3-6v6m0 0l-3-3m3 3l-3 3" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-purple-700 dark:text-purple-300">Seamless Screen Sharing</h3>
                <p className="text-gray-600 dark:text-gray-300">Share your screen or window with a single click for effortless collaboration.</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center border border-gray-100 dark:border-gray-700 transition hover:scale-105 hover:shadow-2xl">
              <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-700 text-white text-3xl">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V7.5A4.5 4.5 0 008 7.5v3m8.5 0A2.5 2.5 0 0121 13v3.5A2.5 2.5 0 0118.5 19h-13A2.5 2.5 0 013 16.5V13a2.5 2.5 0 012.5-2.5m13 0h-13" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-green-700 dark:text-green-300">Secure & Private</h3>
                <p className="text-gray-600 dark:text-gray-300">Your meetings are protected with end-to-end encryption and privacy controls.</p>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="w-full max-w-4xl mx-auto py-16 flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-gray-900 dark:text-white">Ready to get started?</h2>
          <p className="text-lg text-gray-700 dark:text-gray-200 mb-8 text-center">Create your first meeting or join an existing one in seconds.</p>
          {/* No MeetingActions or links here as requested */}
        </section>
      </main>
    </div>
  );
}
