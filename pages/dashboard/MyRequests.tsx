import React, { useState } from 'react';
import { Filter, Calendar, MapPin, Package } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { mockRequests } from '../../utils/mockData';
import { RequestStatus } from '../../types';

const MyRequests: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case 'pending': return <Badge variant="warning">Pending</Badge>;
      case 'approved': return <Badge variant="success">Approved</Badge>;
      case 'installed': return <Badge variant="neutral">Installed</Badge>;
      case 'rejected': return <Badge variant="danger">Rejected</Badge>;
    }
  };

  const filteredRequests = filter === 'all' 
    ? mockRequests 
    : mockRequests.filter(r => r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Sensor Requests</h1>
        <div className="flex items-center space-x-2">
           <Filter className="h-4 w-4 text-gray-500 dark:text-gray-400" />
           <select 
             className="border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white rounded-xl text-sm focus:ring-primary focus:border-primary p-2.5 outline-none transition-colors"
             value={filter}
             onChange={(e) => setFilter(e.target.value)}
           >
             <option value="all">All Requests</option>
             <option value="pending">Pending</option>
             <option value="approved">Approved</option>
             <option value="installed">Installed</option>
           </select>
        </div>
      </div>

      <div className="space-y-4">
        {filteredRequests.map((req) => (
           <Card key={req.id} className="hover:shadow-md transition-shadow">
             <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
               <div className="flex-1">
                 <div className="flex items-center justify-between mb-2">
                   <span className="font-mono text-gray-500 dark:text-gray-400 text-sm">{req.id}</span>
                   <div className="md:hidden">{getStatusBadge(req.status)}</div>
                 </div>
                 
                 <div className="flex items-center text-gray-900 dark:text-white font-bold text-lg mb-1">
                   <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                   {req.locationName} <span className="text-gray-400 mx-2">→</span> {req.subStoreName}
                 </div>

                 <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm mb-4 font-medium">
                   <Package className="h-4 w-4 mr-2 text-gray-400" />
                   {req.items.join(', ')}
                 </div>

                 <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" /> Submitted: {req.date}
                    </div>
                    {req.urgency === 'urgent' && (
                      <span className="text-red-600 dark:text-red-400 font-bold flex items-center">
                         🔴 Urgent
                      </span>
                    )}
                 </div>
               </div>

               <div className="flex flex-col items-end space-y-3 min-w-[200px]">
                 <div className="hidden md:block">{getStatusBadge(req.status)}</div>
                 {req.adminNote && (
                   <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 border border-blue-100 dark:border-blue-900/50 text-xs p-3 rounded-lg w-full">
                     <strong className="block mb-1">Admin Note:</strong>
                     {req.adminNote}
                   </div>
                 )}
               </div>
             </div>
           </Card>
        ))}
      </div>
    </div>
  );
};

export default MyRequests;