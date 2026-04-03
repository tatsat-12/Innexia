import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CornerUpLeft, Search, Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function WorkOrderList() {
  const [activeTab, setActiveTab] = useState<'open' | 'completed'>('open');
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Work Orders</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage and track all facility maintenance requests</p>
        </div>
        <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
          <Button 
            onClick={() => navigate('/work-order/create-internal')}
            variant="outline"
          >
            <Plus className="mr-2 h-4 w-4" /> Create Internal Work Order
          </Button>
          <Button 
            onClick={() => navigate('/work-order/create-external')}
            className="bg-brand-blue hover:bg-brand-accent text-white"
          >
            <Plus className="mr-2 h-4 w-4" /> Create External Work Order
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b bg-slate-50/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex rounded-md bg-muted p-1">
            <button 
              onClick={() => setActiveTab('open')}
              className={`px-6 py-1.5 text-sm font-medium rounded-sm transition-all ${
                activeTab === 'open' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'
              }`}
            >
              Open
            </button>
            <button 
              onClick={() => setActiveTab('completed')}
              className={`px-6 py-1.5 text-sm font-medium rounded-sm transition-all ${
                activeTab === 'completed' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'
              }`}
            >
              Completed
            </button>
          </div>
          
          <div className="w-full sm:w-72 relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
               <Search className="h-4 w-4" />
             </div>
             <Input 
               type="text" 
               placeholder="Search work orders..." 
               className="pl-9 bg-background"
             />
          </div>
        </div>

        {/* Table Head */}
        <div className="w-full overflow-auto">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                {activeTab === 'open' && (
                  <TableHead className="w-12 text-center align-middle relative">
                     <Checkbox className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </TableHead>
                )}
                <TableHead>{activeTab === 'completed' ? 'Room No' : 'Work Order Date'}</TableHead>
                {activeTab === 'open' && <TableHead>Room No</TableHead>}
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                {activeTab === 'completed' && <TableHead>Completed Date</TableHead>}
                <TableHead>Reason</TableHead>
                <TableHead>Reviewer</TableHead>
                <TableHead>Assigned To</TableHead>
                {activeTab === 'completed' && <TableHead>Remark</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Empty State */}
              <TableRow>
                <TableCell colSpan={10} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <Search className="h-8 w-8 mb-4 opacity-50" />
                    <p className="text-lg font-medium text-foreground mb-1">No Work Orders Found</p>
                    <p className="text-sm">There are currently no records matching your selected tab and search criteria.</p>
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-50/50 border-t flex flex-wrap justify-end gap-2">
           {activeTab === 'open' ? (
             <>
              <Button className="bg-emerald-500 hover:bg-emerald-600">
                <Check className="mr-2 h-4 w-4" /> Complete Order
              </Button>
              <Button variant="outline" className="text-slate-700 hover:text-amber-500">
                <CornerUpLeft className="mr-2 h-4 w-4" /> Return To Housekeeping
              </Button>
             </>
           ) : (
             <>
              <Button variant="destructive">
                <Check className="mr-2 h-4 w-4" /> Re-open Order
              </Button>
              <Button variant="outline" className="text-slate-700 hover:text-amber-500">
                <CornerUpLeft className="mr-2 h-4 w-4" /> Return To Housekeeping
              </Button>
             </>
           )}
        </div>
      </div>
    </div>
  );
}
