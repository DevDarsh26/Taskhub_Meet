"use client"
import React, { use } from 'react'
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useRef } from 'react';
import { CloudCog } from 'lucide-react';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Image from "next/image";

// Assuming you have a utility function to generate random IDs

const VideoMeeting = () => {
  const params = useParams();
  const roomId = params?.roomId; // Use optional chaining to avoid errors if params is undefined
  const { data: session, status } = useSession();
  const router = useRouter();
  const containerRef = useRef(null); // Reference to the container where the meeting will be rendered
  const [zp, setZp] = useState(null); // State to hold the ZegoUIKitPrebuilt instance
  const [isInMeeting, setIsInMeeting] = useState(false); // State to track if the user is in a meeting


  useEffect(() => {
    if(status === 'authenticated' && session?.user?.name && containerRef.current ) {
      joinMeeting(containerRef.current);
      console.log('session is authenticated');
    }else{
      console.log('session is not authenticated');
      toast.error('You need to be logged in to join a meeting');
    
    }
  },[session, status])


  useEffect(() => {
    return()=>{
      if(zp){
        zp.destroy()
      }
    }
  },[zp])






  const joinMeeting = async (element) => {
    // generate Kit Token
    const appID = Number(process.env.NEXT_PUBLIC_ZEGOAPP_ID);
    const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET;
    if (!appID && !serverSecret) {
      throw new Error('Zego App ID and Server Secret are required');
    }
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomId, session?.user?.id || Date.now().toString(), session?.user?.name || `Guest`);

    // Determine host: for demo, host if email === roomId (customize as needed)
    const isHost = session?.user?.email === roomId;

    // Create instance object from Kit Token.
    const zegoInstance = ZegoUIKitPrebuilt.create(kitToken);
    setZp(zegoInstance); // Set the ZegoUIKitPrebuilt instance to state
    // start the call
    zegoInstance.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: 'join via this link',
          url: `${window.location.origin}/video-meeting/${roomId}`,
        },
      ],
      scenario: {
        // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
      },
      showAudioVideoSettingsButton: true,
      showScreenSharingButton: true,
      showTurnOffRemoteCameraButton: isHost,
      showTurnOffRemoteMicrophoneButton: isHost,
      showLeaveButton: true,
      onJoinRoom: () => {
        toast.success("Meeting joined successfully")
        setIsInMeeting(true);
      },
      onLeaveRoom: () => {
        endMeeting()
      }
    });
  };

  const endMeeting = ()=>{
    if(zp){
      zp.destroy()
    }
    toast.success("Meeting end successfully")
    setZp(null);
    setIsInMeeting(false)
    router.push('/')
  }


    return (
      <div className='flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900'>
        <div className={`flex-grow flex flex-col md:flex-roe relative ${isInMeeting ? 'h-screen' : ''}`}>
          <div ref={containerRef} className='video-container flex-grow' style={{height:isInMeeting ? "100%" : 'calc(100vh - 4rem)'}}>
            

          </div>
        </div>
      </div>
    )
  }

  export default VideoMeeting
