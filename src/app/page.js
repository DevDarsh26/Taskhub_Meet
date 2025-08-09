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
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="flex-grow p-8 pt-20 ">
        <div className="max-w-7xl mx-auto ">
          <div className="flex flex-col md:flex-row items-center justify-between ">
            <div className="md:w-1/2 mb-8 md:mb-0 ">
              <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
                Welcome to TH-Meet 
              </h1>
              <p className="text-3xl text-gray-600 dark:text-gray-300">High quality video calls and seamless meeting for everyone</p>
                <MeetingActions />
            </div>
            <div className="md:w-1/2 ">
              <MeetingFeature />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
