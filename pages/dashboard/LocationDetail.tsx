import React, { useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { MapPin, Edit2, Plus, ArrowLeft, Thermometer, DoorOpen, Wifi, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import SubStoreAccordion from '../../components/dashboard/SubStoreAccordion';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import { mockLocations } from '../../utils/mockData';
import { UrgencyLevel } from '../../types';

const LocationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const locationPath = useLocation();
  const isAdmin = locationPath.pathname.includes('/admin');

  const location = mockLocations.find(l => l.id === id);
  
  const [isAddSubStoreOpen, setIsAddSubStoreOpen] = useState(false);
  const [isRequestSensorOpen, setIsRequestSensorOpen] = useState(false);
  const [selectedSubStoreForRequest, setSelectedSubStoreForRequest] = useState('');
  
  // Request Modal State
  const [requestUrgency, setRequestUrgency] = useState<UrgencyLevel>('normal');
  const [selectedTypes, setSelectedTypes] = useState<{temp: number, door: number, gateway: number}>({temp: 0, door: 0, gateway: 0});

  if (!location) {
    return <div className="text-center py-12 text-gray-500 dark:text-gray-400">Location not found</div>;
  }

  const handleRequestSensor = (subStoreName: string) => {
    setSelectedSubStoreForRequest(subStoreName);
    setSelectedTypes({temp: 0, door: 0, gateway: 0}); // Reset
    setIsRequestSensorOpen(true);
  };

  const handleTypeSelect = (type: 'temp' | 'door' | 'gateway') => {
    setSelectedTypes(prev => ({
        ...prev,
        [type]: prev[type] > 0 ? 0 : 1
    }));
  };

  const incrementType = (type: 'temp' | 'door' | 'gateway') => {
      setSelectedTypes(prev => ({...prev, [type]: prev[type] + 1}));
  };

  const decrementType = (type: 'temp' | 'door' | 'gateway') => {
      setSelectedTypes(prev => ({...prev, [type]: Math.max(0, prev[type] - 1)}));
  };

  return (
    <div className="space-y-6">
      {/* Header with smart back link */}
      <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
         <Link to={isAdmin ? "/admin/locations" : "/dashboard/locations"} className="hover:text-primary dark:hover:text-primary flex items-center transition-colors">
           <ArrowLeft className="h-4 w-4 mr-1" /> {isAdmin ? "Back to All Locations" : "Back to My Locations"}
         </Link>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 border border-gray-100 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{location.name}</h1>
          <div className="flex items-center text-gray-500 dark:text-gray-400 mt-1">
            <MapPin className="h-4 w-4 mr-1" />
            {location.address}
          </div>
        </div>
        {isAdmin && (
            <div className="bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-md text-sm text-gray-600 dark:text-gray-300 font-medium">
                Admin Mode: Full Access
            </div>
        )}
        {!isAdmin && (
            <Button variant="outline" size="sm">
            <Edit2 className="h-4 w-4 mr-2" /> Edit Location
            </Button>
        )}
      </div>

      {/* Sub-Stores List */}
      <div className="space-y-4">
        {location.subStores.map(subStore => (
          <SubStoreAccordion 
            key={subStore.id} 
            subStore={subStore} 
            onRequestSensor={handleRequestSensor}
            isAdmin={isAdmin}
          />
        ))}
      </div>

      {/* Add Sub-Store Button */}
      <div className="flex justify-center pt-4">
        <Button variant="secondary" className="border-dashed" onClick={() => setIsAddSubStoreOpen(true)}>
          <Plus className="h-5 w-5 mr-2" />
          Add Sub-Store
        </Button>
      </div>

      {/* MODAL: Add Sub-Store */}
      <Modal isOpen={isAddSubStoreOpen} onClose={() => setIsAddSubStoreOpen(false)} title="Add New Sub-Store">
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAddSubStoreOpen(false); }}>
          <Input label="Sub-Store Name" placeholder="e.g. Meat Freezer" required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Min Target (°F)" type="number" placeholder="-5" required />
            <Input label="Max Target (°F)" type="number" placeholder="5" required />
          </div>
          <div className="space-y-1">
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Notes</label>
             <textarea 
                className="block w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary sm:text-sm transition-all" 
                rows={2} 
             />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={() => setIsAddSubStoreOpen(false)}>Cancel</Button>
            <Button type="submit">Create Sub-Store</Button>
          </div>
        </form>
      </Modal>

      {/* MODAL: Request Sensor (Redesigned) */}
      <Modal isOpen={isRequestSensorOpen} onClose={() => setIsRequestSensorOpen(false)} title="Request New Equipment" size="lg">
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsRequestSensorOpen(false); alert('Request Submitted! ID: REQ-999'); }}>
          
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-md border border-blue-100 dark:border-blue-900/30 mb-4 text-sm text-blue-800 dark:text-blue-100">
             Requesting equipment for: <strong>{location.name}</strong> → <strong>{selectedSubStoreForRequest}</strong>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Select Equipment Needed</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Temp Probe Card */}
                <div 
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        selectedTypes.temp > 0 
                        ? 'ring-2 ring-primary border-primary bg-blue-50 dark:bg-blue-900/20 dark:border-primary' 
                        : 'border-gray-200 dark:border-slate-600 hover:border-gray-300 dark:hover:border-slate-500 bg-white dark:bg-slate-800'
                    }`}
                    onClick={() => handleTypeSelect('temp')}
                >
                    <div className="flex justify-between items-start mb-2">
                        <Thermometer className={`h-6 w-6 ${selectedTypes.temp > 0 ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`} />
                        {selectedTypes.temp > 0 && <CheckCircle2 className="h-5 w-5 text-primary" />}
                    </div>
                    <p className="font-bold text-gray-900 dark:text-white">Temp Probe</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Standard wireless temperature sensor.</p>
                    
                    {selectedTypes.temp > 0 && (
                        <div className="flex items-center justify-between bg-white dark:bg-slate-700 rounded border border-gray-200 dark:border-slate-600 px-2 py-1" onClick={e => e.stopPropagation()}>
                            <button type="button" onClick={() => decrementType('temp')} className="px-2 text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold">-</button>
                            <span className="font-mono text-gray-900 dark:text-white">{selectedTypes.temp}</span>
                            <button type="button" onClick={() => incrementType('temp')} className="px-2 text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold">+</button>
                        </div>
                    )}
                </div>

                {/* Door Sensor Card */}
                <div 
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        selectedTypes.door > 0 
                        ? 'ring-2 ring-primary border-primary bg-blue-50 dark:bg-blue-900/20 dark:border-primary' 
                        : 'border-gray-200 dark:border-slate-600 hover:border-gray-300 dark:hover:border-slate-500 bg-white dark:bg-slate-800'
                    }`}
                    onClick={() => handleTypeSelect('door')}
                >
                    <div className="flex justify-between items-start mb-2">
                        <DoorOpen className={`h-6 w-6 ${selectedTypes.door > 0 ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`} />
                        {selectedTypes.door > 0 && <CheckCircle2 className="h-5 w-5 text-primary" />}
                    </div>
                    <p className="font-bold text-gray-900 dark:text-white">Door Sensor</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Detects if door is left open.</p>
                     {selectedTypes.door > 0 && (
                        <div className="flex items-center justify-between bg-white dark:bg-slate-700 rounded border border-gray-200 dark:border-slate-600 px-2 py-1" onClick={e => e.stopPropagation()}>
                            <button type="button" onClick={() => decrementType('door')} className="px-2 text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold">-</button>
                            <span className="font-mono text-gray-900 dark:text-white">{selectedTypes.door}</span>
                            <button type="button" onClick={() => incrementType('door')} className="px-2 text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold">+</button>
                        </div>
                    )}
                </div>

                 {/* Gateway Card */}
                 <div 
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        selectedTypes.gateway > 0 
                        ? 'ring-2 ring-primary border-primary bg-blue-50 dark:bg-blue-900/20 dark:border-primary' 
                        : 'border-gray-200 dark:border-slate-600 hover:border-gray-300 dark:hover:border-slate-500 bg-white dark:bg-slate-800'
                    }`}
                    onClick={() => handleTypeSelect('gateway')}
                >
                    <div className="flex justify-between items-start mb-2">
                        <Wifi className={`h-6 w-6 ${selectedTypes.gateway > 0 ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`} />
                        {selectedTypes.gateway > 0 && <CheckCircle2 className="h-5 w-5 text-primary" />}
                    </div>
                    <p className="font-bold text-gray-900 dark:text-white">IoT Gateway</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Hub for sensor connectivity.</p>
                     {selectedTypes.gateway > 0 && (
                        <div className="flex items-center justify-between bg-white dark:bg-slate-700 rounded border border-gray-200 dark:border-slate-600 px-2 py-1" onClick={e => e.stopPropagation()}>
                            <button type="button" onClick={() => decrementType('gateway')} className="px-2 text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold">-</button>
                            <span className="font-mono text-gray-900 dark:text-white">{selectedTypes.gateway}</span>
                            <button type="button" onClick={() => incrementType('gateway')} className="px-2 text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white font-bold">+</button>
                        </div>
                    )}
                </div>
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Installation Urgency</label>
             <div className="grid grid-cols-3 gap-3">
               {['normal', 'soon', 'urgent'].map((u) => (
                 <div 
                    key={u} 
                    className={`cursor-pointer border rounded-md p-3 text-center transition-all ${
                        requestUrgency === u 
                        ? 'bg-gray-800 dark:bg-primary text-white border-gray-800 dark:border-primary' 
                        : 'bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-600'
                    }`}
                    onClick={() => setRequestUrgency(u as UrgencyLevel)}
                 >
                    <p className={`capitalize font-medium text-sm ${requestUrgency === u ? 'text-white' : 'text-gray-900 dark:text-gray-200'}`}>{u}</p>
                    <p className={`text-xs ${requestUrgency === u ? 'text-gray-300 dark:text-blue-100' : 'text-gray-500 dark:text-gray-400'}`}>
                        {u === 'normal' ? '2-3 weeks' : u === 'soon' ? '1 week' : 'ASAP'}
                    </p>
                 </div>
               ))}
             </div>
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Installation Notes</label>
            <textarea 
               className="block w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary sm:text-sm transition-all" 
               rows={2} 
               placeholder="E.g., Need installation before 10 AM..." 
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100 dark:border-slate-700">
            <Button type="button" variant="secondary" onClick={() => setIsRequestSensorOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={selectedTypes.temp + selectedTypes.door + selectedTypes.gateway === 0}>
                Submit Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default LocationDetail;