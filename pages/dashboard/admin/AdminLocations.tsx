import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import { mockLocations, mockCustomers } from '../../../utils/mockData';

const AdminLocations: React.FC = () => {
  const [selectedCustomer, setSelectedCustomer] = useState('all');

  const filteredLocations = selectedCustomer === 'all' 
    ? mockLocations 
    : mockLocations.filter(l => l.customerId === selectedCustomer);

  const getCustomerName = (id: string) => {
    return mockCustomers.find(c => c.id === id)?.name || 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Locations</h1>
        <div className="w-full sm:w-64">
           <select 
             className="block w-full pl-3 pr-10 py-2.5 text-base border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-xl shadow-sm"
             value={selectedCustomer}
             onChange={(e) => setSelectedCustomer(e.target.value)}
           >
             <option value="all">All Customers</option>
             {mockCustomers.map(c => (
               <option key={c.id} value={c.id}>{c.name}</option>
             ))}
           </select>
        </div>
      </div>

      <Card className="p-0 overflow-hidden border-none shadow-soft dark:shadow-none" noPadding>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
            <thead className="bg-gray-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Address</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sub-Stores</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sensors</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-100 dark:divide-slate-700">
              {filteredLocations.map((loc) => {
                const sensorCount = loc.subStores.reduce((acc, s) => acc + s.sensors.length, 0);
                return (
                  <tr key={loc.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">{loc.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">ID: {loc.id}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                       <div className="text-sm text-gray-900 dark:text-gray-200">{getCustomerName(loc.customerId)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                       <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                         <MapPin className="h-3 w-3 mr-1" /> {loc.address}
                       </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-mono text-gray-700 dark:text-gray-300">
                       {loc.subStores.length}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-mono text-gray-700 dark:text-gray-300">
                       {sensorCount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                         loc.status === 'good' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                         loc.status === 'warning' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                         'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                       }`}>
                         {loc.status.charAt(0).toUpperCase() + loc.status.slice(1)}
                       </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                       <Link to={`/admin/locations/${loc.id}`}>
                         <Button size="sm" variant="outline" className="dark:text-white dark:border-slate-600 dark:hover:bg-slate-700">View</Button>
                       </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AdminLocations;