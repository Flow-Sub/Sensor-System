import React, { useState } from 'react';
import { ChevronDown, ChevronUp, AlertTriangle, Thermometer, DoorOpen, Settings, Info, Zap, Box, Phone, Mail, Activity } from 'lucide-react';
import { SubStore } from '../../types';
import Button from '../ui/Button';
import Toggle from '../ui/Toggle';
import TemperatureChart from './TemperatureChart';

interface SubStoreAccordionProps {
  subStore: SubStore;
  onRequestSensor: (subStoreName: string) => void;
  isAdmin?: boolean;
}

const SubStoreAccordion: React.FC<SubStoreAccordionProps> = ({ subStore, onRequestSensor, isAdmin = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Status Helper
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-500 dark:text-green-400';
      case 'warning': return 'text-yellow-500 dark:text-yellow-400';
      case 'critical': return 'text-red-500 dark:text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusBg = (status: string) => {
     switch (status) {
      case 'good': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className={`bg-white dark:bg-slate-800 border rounded-2xl mb-4 shadow-soft dark:shadow-none transition-all duration-300 ${isExpanded ? 'ring-2 ring-primary border-transparent shadow-lg' : 'border-gray-100 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'}`}>
      {/* Header */}
      <div 
        className="p-5 cursor-pointer flex items-center justify-between"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-4">
          <div className={`h-3 w-3 rounded-full ${getStatusBg(subStore.status)} ring-4 ring-opacity-20 ${subStore.status === 'critical' ? 'ring-red-500' : 'ring-transparent'}`} />
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-none">{subStore.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 flex items-center font-medium">
              <Activity className="h-3 w-3 mr-1" />
              {subStore.sensors.length} Active Sensors
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <span className={`text-2xl font-bold font-mono tracking-tight ${getStatusColor(subStore.status)}`}>
              {subStore.temp}
            </span>
            <p className="text-xs text-gray-400 dark:text-gray-500 uppercase font-bold tracking-wider">Current</p>
          </div>
          <div className={`p-2 rounded-full transition-colors ${isExpanded ? 'bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'}`}>
             {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-gray-100 dark:border-slate-700">
          
          {/* Dashboard Row */}
          <div className="p-6 bg-gray-50/50 dark:bg-slate-900/30">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left: Sensor List */}
                <div className="lg:col-span-1 space-y-3">
                   <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Live Sensor Data</h4>
                   {subStore.sensors.map((sensor) => (
                      <div key={sensor.id} className="bg-white dark:bg-slate-800 p-3 rounded-xl border border-gray-100 dark:border-slate-700 flex items-center justify-between shadow-sm">
                         <div className="flex items-center">
                            <div className={`p-2 rounded-lg mr-3 ${sensor.type === 'temp' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400'}`}>
                               {sensor.type === 'temp' ? <Thermometer className="h-4 w-4" /> : <DoorOpen className="h-4 w-4" />}
                            </div>
                            <div>
                               <p className="text-sm font-bold text-gray-900 dark:text-white">{sensor.name}</p>
                               <p className="text-xs text-gray-500 dark:text-gray-400">{sensor.status === 'online' ? '● Online' : '○ Offline'}</p>
                            </div>
                         </div>
                         <span className="font-mono font-bold text-gray-800 dark:text-gray-200">{sensor.value}</span>
                      </div>
                   ))}
                </div>

                {/* Right: Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                   <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">24h Temperature Trend</h4>
                      <div className="flex gap-2">
                        <span className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 text-xs rounded font-bold">Last 24h</span>
                      </div>
                   </div>
                   <div className="h-40">
                      <TemperatureChart />
                   </div>
                </div>
             </div>
          </div>

          {/* Configuration Section */}
          <div className="p-6">
            <div className="flex items-center mb-6">
               <Settings className="h-5 w-5 text-gray-400 dark:text-gray-500 mr-2" />
               <h3 className="text-lg font-bold text-gray-900 dark:text-white">Alert Configuration</h3>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
               
               {/* Level 1: Critical */}
               <div className="border border-red-100 dark:border-red-900/30 rounded-xl overflow-hidden bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-red-50 dark:bg-red-900/20 p-4 border-b border-red-100 dark:border-red-900/30 flex justify-between items-center">
                     <div className="flex items-center text-red-700 dark:text-red-400 font-bold">
                        <AlertTriangle className="h-4 w-4 mr-2" /> Level 1: Critical
                     </div>
                     <Toggle checked={true} onChange={() => {}} />
                  </div>
                  <div className="p-4 space-y-4">
                     <div>
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Triggers</label>
                        <div className="flex items-center gap-2 mt-2">
                           <input className="w-full p-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded text-center font-mono text-sm dark:text-white" defaultValue={`${subStore.minTarget - 5}°`} />
                           <span className="text-gray-400 text-xs">to</span>
                           <input className="w-full p-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded text-center font-mono text-sm dark:text-white" defaultValue={`${subStore.maxTarget + 5}°`} />
                        </div>
                     </div>
                     <div className="pt-2 border-t border-gray-50 dark:border-slate-700">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 block">Emergency Contact</label>
                        <div className="space-y-2">
                           <div className="relative">
                              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                              <input className="w-full pl-9 p-2 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded focus:border-red-500 outline-none transition-colors dark:text-white" placeholder="Emergency Phone" defaultValue="555-911-0001" />
                           </div>
                           <div className="relative">
                              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                              <input className="w-full pl-9 p-2 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded focus:border-red-500 outline-none transition-colors dark:text-white" placeholder="Emergency Email" defaultValue="alert@hospital.org" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Level 2: Warning */}
               <div className="border border-orange-100 dark:border-orange-900/30 rounded-xl overflow-hidden bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-orange-50 dark:bg-orange-900/20 p-4 border-b border-orange-100 dark:border-orange-900/30 flex justify-between items-center">
                     <div className="flex items-center text-orange-700 dark:text-orange-400 font-bold">
                        <Info className="h-4 w-4 mr-2" /> Level 2: Warning
                     </div>
                     <Toggle checked={true} onChange={() => {}} />
                  </div>
                  <div className="p-4 space-y-4">
                     <div>
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Triggers</label>
                        <div className="flex items-center justify-between mt-2 bg-gray-50 dark:bg-slate-900 p-2 rounded border border-gray-100 dark:border-slate-700">
                           <span className="text-sm text-gray-600 dark:text-gray-300">Door Open &gt; 15m</span>
                        </div>
                        <div className="flex items-center justify-between mt-2 bg-gray-50 dark:bg-slate-900 p-2 rounded border border-gray-100 dark:border-slate-700">
                           <span className="text-sm text-gray-600 dark:text-gray-300">Temp deviation ±3°</span>
                        </div>
                     </div>
                     <div className="pt-2 border-t border-gray-50 dark:border-slate-700">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 block">Warning Contact</label>
                        <div className="space-y-2">
                           <div className="relative">
                              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                              <input className="w-full pl-9 p-2 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded focus:border-orange-500 outline-none transition-colors dark:text-white" placeholder="Manager Phone" defaultValue="555-123-4567" />
                           </div>
                           <div className="relative">
                              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                              <input className="w-full pl-9 p-2 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded focus:border-orange-500 outline-none transition-colors dark:text-white" placeholder="Manager Email" defaultValue="manager@hospital.org" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Level 3: Info */}
               <div className="border border-blue-100 dark:border-blue-900/30 rounded-xl overflow-hidden bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 border-b border-blue-100 dark:border-blue-900/30 flex justify-between items-center">
                     <div className="flex items-center text-blue-700 dark:text-blue-400 font-bold">
                        <Zap className="h-4 w-4 mr-2" /> Level 3: Info
                     </div>
                     <Toggle checked={false} onChange={() => {}} />
                  </div>
                  <div className="p-4 space-y-4">
                     <div>
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Reports</label>
                        <div className="space-y-2 mt-2">
                           <label className="flex items-center space-x-2">
                              <input type="checkbox" className="rounded text-blue-600" checked readOnly />
                              <span className="text-sm text-gray-600 dark:text-gray-300">Daily Summary</span>
                           </label>
                           <label className="flex items-center space-x-2">
                              <input type="checkbox" className="rounded text-blue-600" />
                              <span className="text-sm text-gray-600 dark:text-gray-300">Weekly Efficiency</span>
                           </label>
                        </div>
                     </div>
                     <div className="pt-2 border-t border-gray-50 dark:border-slate-700">
                        <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 block">Report Contact</label>
                        <div className="space-y-2">
                           <div className="relative">
                              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                              <input className="w-full pl-9 p-2 text-sm bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded focus:border-blue-500 outline-none transition-colors dark:text-white" placeholder="Report Email" defaultValue="admin@hospital.org" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

            </div>
            
            {/* Footer Actions */}
            <div className="mt-8 flex justify-end items-center border-t border-gray-100 dark:border-slate-700 pt-4">
               {isAdmin ? (
                 <Button size="sm">Save Configuration</Button>
               ) : (
                 <Button 
                    variant="secondary" 
                    className="text-blue-600 border-blue-200 dark:border-blue-900 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    onClick={() => onRequestSensor(subStore.name)}
                 >
                    <Box className="h-4 w-4 mr-2" />
                    Request New Sensor
                 </Button>
               )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubStoreAccordion;