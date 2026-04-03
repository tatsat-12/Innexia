import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from "lucide-react";
import Datepicker from "react-tailwindcss-datepicker";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function WorkOrderExternalCreate() {
  const navigate = useNavigate();
  const [woDate, setWoDate] = useState({
    startDate: new Date(),
    endDate: new Date()
  });
  const [dateRange, setDateRange] = useState({
    startDate: new Date(),
    endDate: new Date(new Date().setDate(new Date().getDate() + 7))
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
        <span className="hover:text-brand-blue transition-colors cursor-pointer" onClick={() => navigate('/work-order')}>Work Order - External</span>
        <span>/</span>
        <span className="font-semibold text-foreground">Maintain Work Order</span>
      </div>

      <div className="bg-background rounded-xl shadow-sm border p-6 sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 border-b pb-2">
            <Label className="w-full sm:w-1/3 sm:text-right">Work Order For</Label>
            <RadioGroup defaultValue="room" className="w-full sm:w-2/3 flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="room" id="ext-r1" />
                <Label htmlFor="ext-r1" className="cursor-pointer font-normal">Room</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="location" id="ext-r2" />
                <Label htmlFor="ext-r2" className="cursor-pointer font-normal">Location</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="hidden lg:block"></div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
             <Label className="w-full sm:w-1/3 sm:text-right">Work Order Date<span className="text-destructive ml-1">*</span></Label>
            <div className="w-full sm:w-2/3">
              <Datepicker 
                popoverDirection="down"
                useRange={false}
                asSingle={true}
                value={woDate}
                onChange={(newValue: any) => setWoDate(newValue)}
                inputClassName="w-full border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring focus:border-ring bg-background text-foreground"
              />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <Label className="w-full sm:w-1/3 sm:text-right">Start-End Date</Label>
            <div className="w-full sm:w-2/3">
              <Datepicker 
                popoverDirection="down"
                value={dateRange}
                onChange={(newValue: any) => setDateRange(newValue)}
                inputClassName="w-full border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring focus:border-ring bg-background text-foreground"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <Label className="w-full sm:w-1/3 sm:text-right">Floor</Label>
            <div className="w-full sm:w-2/3 flex rounded-md">
              <Input className="rounded-r-none focus-visible:z-10 flex-1" />
              <Button className="rounded-l-none border-y border-r border-brand-blue border-l-0 bg-brand-blue hover:border-brand-accent hover:bg-brand-accent text-white whitespace-nowrap font-semibold tracking-wide">Select All</Button>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <Label className="w-full sm:w-1/3 sm:text-right">Room Type</Label>
            <div className="w-full sm:w-2/3">
              <Input className="w-full" />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-x-16 mt-2">
            <div className="hidden lg:block"></div> 
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
              <Label className="w-full sm:w-1/3 sm:text-right">Rooms<span className="text-destructive ml-1">*</span></Label>
              <div className="w-full sm:w-2/3 flex rounded-md">
                   <Input className="rounded-r-none focus-visible:z-10 flex-1" />
                   <Button className="rounded-l-none border-y border-r border-brand-blue border-l-0 bg-brand-blue hover:border-brand-accent hover:bg-brand-accent text-white whitespace-nowrap font-semibold tracking-wide">Select All</Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
             <Label className="w-full sm:w-1/3 sm:text-right">Vendor</Label>
            <div className="w-full sm:w-2/3">
               <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a vendor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="v1">Vendor 1</SelectItem>
                  <SelectItem value="v2">Vendor 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <Label className="w-full sm:w-1/3 sm:text-right">Reviewer</Label>
            <div className="w-full sm:w-2/3">
              <Select defaultValue="bs">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bs">Binita Solanki</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <Label className="w-full sm:w-1/3 sm:text-right">Reason<span className="text-destructive ml-1">*</span></Label>
            <div className="w-full sm:w-2/3">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="r1">Plumbing</SelectItem>
                  <SelectItem value="r2">Electrical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 pt-4 border-t">
            <Label className="w-full sm:w-1/6 sm:text-right pt-2 min-w-[120px]">Remark</Label>
            <div className="flex-1 lg:max-w-5xl">
               <Textarea placeholder="Add any additional remarks..." className="min-h-[120px]" />
            </div>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-start gap-3">
            <div className="flex items-center h-5 mt-0.5">
               <Checkbox id="ext-ooo" />
            </div>
            <Label htmlFor="ext-ooo" className="text-sm text-muted-foreground font-normal leading-relaxed max-w-lg cursor-pointer">
              Selected rooms will be marked Out Of Order. Upon creating this work order, the selected vendor will be notified.
            </Label>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
            <Button className="bg-brand-blue hover:bg-brand-accent text-white">
              <Plus className="mr-2 h-4 w-4" /> Create Work Order
            </Button>
            <Button 
              variant="outline"
              onClick={() => navigate('/work-order')}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
