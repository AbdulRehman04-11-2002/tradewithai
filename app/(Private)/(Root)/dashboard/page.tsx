'use client'

import React from 'react';
import { 
  IoDocumentTextOutline,  
  IoPersonOutline, 
  IoCardOutline,
  IoListOutline,
  IoChevronDownOutline,
  IoGitPullRequestOutline
} from 'react-icons/io5';
import { IoCalendarOutline } from 'react-icons/io5';
import StatsCard from '@/components/dashboard/components/StatsCard';
import MetricCard from '@/components/dashboard/components/MetricCard';
import ChartComponent from '@/components/dashboard/components/ChartComponent';
import BidsRequests from '@/components/dashboard/components/BidsRequests';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useAnalytics } from '@/services/query/analytics.query';

export default function DashBoardPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const { data: analytics, isLoading } = useAnalytics();

  return (
    <div className="p-6 bg-[#f6f6f9] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-[40px] font-medium text-[#15192c] tracking-[-0.8px]">
            Dashboard
          </h1>
          <p className="text-[18px] text-[#92959e]">
            Information about your current plan and usages
          </p>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-[321px] h-[61px] justify-start text-left font-medium bg-[#f4f5f7] px-6 py-3 rounded-[12px] border border-[#eaeaea] text-[18px] text-[#15192c] hover:bg-[#f4f5f7] focus:bg-[#f4f5f7]",
                !date && "text-[#15192c]"
              )}
              style={{}}
            >
              <IoCalendarOutline className="mr-3 h-6 w-6 text-[#15192c]" />
              {date ? format(date, "EEEE, dd MMMM yyyy") : <span>Pick a date</span>}
              <IoChevronDownOutline className="ml-auto h-6 w-6 text-[#15192c]" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-white rounded-[16px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.1)] mt-2" align="end">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-[16px] border-0"
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-6 rounded-[20px] shadow-[0px_18px_32px_0px_rgba(208,210,218,0.15)] bg-white">
        <StatsCard 
          icon={IoDocumentTextOutline} 
          title="Products" 
          value={isLoading ? "..." : String(analytics?.totalTemplates ?? 0)} 
          bgColor="bg-[#fff2e9]" 
          iconColor="text-orange-600" 
        />
        <StatsCard 
          icon={IoGitPullRequestOutline} 
          title="Requests" 
          value={isLoading ? "..." : String(analytics?.totalRequests ?? 0)} 
          bgColor="bg-[#ede8ff]" 
          iconColor="text-purple-600" 
        />
        <StatsCard 
          icon={IoPersonOutline} 
          title="Users" 
          value={isLoading ? "..." : String(analytics?.totalUsers ?? 0)} 
          bgColor="bg-[#eaf9ff]" 
          iconColor="text-cyan-600" 
        />
        <StatsCard 
          icon={IoCardOutline} 
          title="Transactions" 
          value={isLoading ? "..." : String(analytics?.totalTransactions ?? 0)} 
          bgColor="bg-[#ffebef]" 
          iconColor="text-pink-600" 
        />
        <StatsCard 
          icon={IoListOutline} 
          title="Logs" 
          value="3" 
          bgColor="bg-[#eaf9ff]" 
          iconColor="text-cyan-600" 
        />
      </div>
      
      <div className='flex flex-col justify-between'>
        <div className="flex gap-6">
          <div className='flex flex-col gap-4 flex-1'>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
              <MetricCard 
                iconSrc="/accepted.svg"
                title="Accepted Deals" 
                value="10" 
                bgColor="bg-[#ecfff4]" 
                iconBgColor="bg-[#beffe9]"
              />
              <MetricCard 
                iconSrc="/pending.svg"
                title="Pending Requests" 
                value="11" 
                bgColor="bg-[#fff5e6]" 
                iconBgColor="bg-[rgba(108,43,0,0.1)]"
              />
              <MetricCard 
                iconSrc="/expired.svg"
                title="Expired Requests" 
                value="4" 
                bgColor="bg-[#ffe4e4]" 
                iconBgColor="bg-[rgba(211,41,41,0.23)]"
              />
              <MetricCard 
                iconSrc="/accepted.svg"
                title="Accepted Deals" 
                value="10" 
                bgColor="bg-[#ecfff4]" 
                iconBgColor="bg-[rgba(106,41,211,0.09)]"
              />
            </div>
            <div className="w-full">
              <ChartComponent />
            </div>
          </div>
          <div className="w-80">
            <BidsRequests />
          </div>
        </div>
      </div>
    </div>
  );
}

