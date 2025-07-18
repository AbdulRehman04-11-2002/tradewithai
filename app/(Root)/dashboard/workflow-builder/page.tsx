'use client'

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Filter, Edit, Plus, Settings } from 'lucide-react';
import WorkflowStepCard from '@/components/shared/WorkflowStepCard';
import { workflowSteps } from '@/data/mockData'
import Image from 'next/image';

export default function WorkFlowBuilderPage() {
  const [selectedProduct, setSelectedProduct] = useState('');

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-semibold text-gray-900">Workflow Builder</h1>
          <p className="text-gray-600">Users can tailor and automate trade flows using custom services.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="flex items-center text-blue-600 border-blue-600">
            <Edit className="w-4 h-4 mr-2" /> Use Templates
          </Button>
          {selectedProduct && (
            <Button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-2" /> New Workflow
            </Button>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-4 mb-6">
        <Input
          placeholder="Search..."
          className="w-64"
        />
        <Button variant="outline" className="flex items-center">
          <Filter className="w-4 h-4 mr-2" /> Filter
        </Button>
        <div className="flex-1"></div>
        <Select onValueChange={setSelectedProduct} value={selectedProduct}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select product" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lc_confirmation">LC Confirmation</SelectItem>
            <SelectItem value="lc_discounting">LC Discounting</SelectItem>
            <SelectItem value="lc_confirmation_discounting">LC Confirmation & Discounting</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon">
          <Settings className="w-4 h-4" />
        </Button>
      </div>

      {selectedProduct ? (
        <>
          <div className="flex items-center justify-between mb-6">
            <Progress value={75} className="w-full mr-4 " />
            <Button variant="outline" className="flex items-center text-blue-600 border-blue-600 mr-2">
              <Edit className="w-4 h-4 mr-2" /> Edit/Remove Step
            </Button>
            <Button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-2" /> Add step
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {workflowSteps.map((step, index) => (
              <WorkflowStepCard key={index} {...step} />
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center mt-20 ml-10 justify-center bg-white p-1 rounded-lg shadow border border-gray-200 min-h-2/5 w-1/4">
          <div className="mb-6">
            <Image src="/assets/workflow-placeholder.svg" width={38} height={26} alt="Add Steps" className="w-38 h-26" />
          </div>
          <Button variant="outline" className="flex items-center text-blue-600 border-blue-600">
            <Plus className="w-4 h-4 mr-2" /> Add Steps
          </Button>
        </div>
      )}
    </div>
  );
}
