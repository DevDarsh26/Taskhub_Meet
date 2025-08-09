"use client";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@radix-ui/react-dropdown-menu';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Link2, Video, Plus, LinkIcon, Copy } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { DialogHeader } from '@/components/ui/dialog';
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { set } from 'mongoose';
import Loader from "@/app/components/Loader";

const MeetingActions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [baseUrl, setBaseUrl] = useState("");
  const router = useRouter();
  const [GeneratedMeetingUrl, setGeneratedMeetingUrl] = useState("");
  const [meetingLink, setMeetingLink] = useState("");

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, [])

  const handleCreateMeetingforLater = () => {
    const roomId = uuidv4();
    const url = `${baseUrl}/video-meeting/${roomId}`;
    setGeneratedMeetingUrl(url);
    setIsDialogOpen(true);
    toast.success("Meeting link created successfully!");
  }

  const handleJoinMeeting = () => {
    if (meetingLink) {
      setIsLoading(true);
      const formattedLink = meetingLink.includes("http") ? meetingLink : `${baseUrl}/video-meeting/${meetingLink}`;
      router.push(formattedLink);
      toast.info("Joining meeting...");
    } else {
      toast.error("Please enter a valid meeting link!");
    }
  }

  const handleStartMeeting = () => {
    setIsLoading(true);
    const roomId = uuidv4();
    const meetingUrl = `${baseUrl}/video-meeting/${roomId}`;
    router.push(meetingUrl);
    toast.info("Joining meeting...");
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(GeneratedMeetingUrl);
    toast.info("Meeting link copied to clipboard!");
  }

  return (
    <>
    {isLoading && <Loader/>}
      <div className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-6 relative z-10'>
        <div className="relative">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className='w-full sm:w-auto' size="lg">
                <Video className='w-5 h-5 mr-2' />
                New meeting
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="backdrop-blur-md bg-white/30 dark:bg-gray-900/30 border border-white/20 dark:border-gray-700/30 shadow-lg rounded-xl p-2 min-w-[220px] mt-2"
              sideOffset={8}
              align="start"
              style={{ zIndex: 50, position: 'absolute' }}
            >
              <DropdownMenuItem className="flex items-center px-3 py-2 rounded-lg hover:bg-white/40 hover:backdrop-blur-sm transition" onClick={handleCreateMeetingforLater}>
                <Link2 className='w-4 h-4 mr-2' />
                Create a meeting for later
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center px-3 py-2 rounded-lg hover:bg-white/40 hover:backdrop-blur-sm transition" onClick={handleStartMeeting}>
                <Plus className='w-4 h-4 mr-2' />
                <span>Start an instant meeting</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className='flex w-full sm:w-auto relative'>
          <span className='absolute left-2 top-1/2 transform -translate-y-1/2'>
            <LinkIcon className='w-4 h-4 text-gray-400' />
          </span>
          <Input
            placeholder="Enter meeting link or link"
            className="pl-8 rounded-r-none pr-10"
            value={meetingLink}
            onChange={(e) => setMeetingLink(e.target.value)}
          />
          <Button className='rounded-l-none bg-gray-800 text-white dark:bg-gray-500' variant="secondary" onClick={handleJoinMeeting}>
            Join
          </Button>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className='max-w-sm rounded-lg p-6'>
          <DialogHeader>
            <DialogTitle className='text-3xl font-normal'>
              Here's you meeting joining link
            </DialogTitle>
          </DialogHeader>
          <div className='flex flex-col space-y-4'>
            <p className='text-sm text-gray-600 dark:text-gray-300'>
              Send this to people you want to meet with. Be sure to save it so you can use it later, too.
            </p>
            <div className='flex items-center justify-between bg-gray-100 dark:bg-gray-800 p-4 rounded-lg'>
              <span className='text-gray-700 dark:text-gray-200 break-all'>
                {GeneratedMeetingUrl.slice(0, 30)}...
              </span>
              <Button variant='ghost' className='hover:bg-gray-200' onClick={copyToClipboard}>
                <Copy className='w-5 h-5 text-orange-500' />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default MeetingActions
