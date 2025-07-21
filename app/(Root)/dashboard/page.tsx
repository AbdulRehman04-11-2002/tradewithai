'use client'

import React from 'react';
import { Calendar as CalendarIcon, Package, Users, MessageSquare, CreditCard, FileText } from 'lucide-react';
import StatsCard from '@/components/dashboard/components/StatsCard';
import MetricCard from '@/components/dashboard/components/MetricCard';
import ChartComponent from '@/components/dashboard/components/ChartComponent';
import BidsRequests from '@/components/dashboard/components/BidsRequests';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function DashBoardPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-semibold text-black">Dashboard</h1>
          <p className="text-gray-600">Information about your current plan and usage</p>
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-[240px] justify-start text-left font-normal bg-white px-4 py-2 rounded-lg shadow-sm",
                !date && "text-black"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-3 rounded-xl shadow bg-white">
        <StatsCard icon={Package} title="Products" value="3" bgColor="bg-orange-100" iconColor="text-orange-600" />
        <StatsCard icon={MessageSquare} title="Requests" value="3456" bgColor="bg-blue-100" iconColor="text-blue-600" />
        <StatsCard icon={Users} title="Users" value="3" bgColor="bg-cyan-100" iconColor="text-cyan-600" />
        <StatsCard icon={CreditCard} title="Transactions" value="2.5 M" bgColor="bg-pink-100" iconColor="text-pink-600" />
        <StatsCard icon={FileText} title="Logs" value="3" bgColor="bg-teal-100" iconColor="text-teal-600" />
      </div>
      <div className='flex flex-col justify-between'>
        <div className="flex gap-6">
          <div className='flex flex-col gap-4 flex-1'>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-22 flex-1">
              <MetricCard icon={Package} title="Accepted Deals" value="10" bgColor="bg-green-100" iconColor="text-green-600" />
              <MetricCard icon={MessageSquare} title="Pending Requests" value="11" bgColor="bg-purple-100" iconColor="text-purple-600" />
              <MetricCard icon={Users} title="Expired Requests" value="4" bgColor="bg-red-100" iconColor="text-red-600" />
              <MetricCard icon={Package} title="Accepted Deals" value="10" bgColor="bg-green-100" iconColor="text-green-600" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-1">
              <div className="lg:col-span-2">
                <ChartComponent />
              </div>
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

