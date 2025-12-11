import React, { useState } from 'react';
import { CheckCircle, Clock, Calendar, Truck, AlertCircle } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Checkbox from '../../../components/ui/Checkbox';
import { mockRequests } from '../../../utils/mockData';
import { ServiceRequest, RequestStatus } from '../../../types';

const SensorRequests: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RequestStatus>('pending');
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);

  const filteredRequests = mockRequests.filter(r => r.status === activeTab);

  const handleApproveClick = (req: ServiceRequest) => {
    setSelectedRequest(req);
    setIsApproveModalOpen(true);
  };

  const TabButton = ({ status, label, icon: Icon }: { status: RequestStatus, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(status)}
      className={`flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm flex items-center justify-center space-x-2 transition-colors ${
        activeTab === status
          ? 'border-primary text-primary'
          : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-slate-600'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
      <span className={`ml-2 py-0.5 px-2.5 rounded-full text-xs ${
        activeTab === status ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-200' : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300'
      }`}>
        {mockRequests.filter(r => r.status === status).length}
      </span>
    </button>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sensor Requests</h1>

      <div className="bg-white dark:bg-slate-800 shadow-soft dark:shadow-none rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-700">
        <div className="border-b border-gray-200 dark:border-slate-700">
          <nav className="-mb-px flex">
            <TabButton status="pending" label="Pending" icon={Clock} />
            <TabButton status="approved" label="Approved" icon={CheckCircle} />
            <TabButton status="scheduled" label="Scheduled" icon={Calendar} />
            <TabButton status="installed" label="Installed" icon={Truck} />
          </nav>
        </div>

        <div className="p-6 bg-gray-50 dark:bg-slate-900 min-h-[500px] space-y-4">
          {filteredRequests.length === 0 && (
             <div className="text-center py-12 text-gray-500 dark:text-gray-400">No requests in this category.</div>
          )}

          {filteredRequests.map(req => (
            <Card key={req.id} className={`border-l-4 ${req.urgency === 'urgent' ? 'border-l-red-500' : 'border-l-blue-500'}`}>
               <div className="flex flex-col md:flex-row justify-between gap-6">
                 {/* Left Info */}
                 <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between md:justify-start md:space-x-4">
                      {req.urgency === 'urgent' && (
                        <span className="flex items-center text-red-600 dark:text-red-400 font-bold text-sm uppercase">
                          <AlertCircle className="h-4 w-4 mr-1" /> Urgent
                        </span>
                      )}
                      <span className="text-sm font-mono text-gray-500 dark:text-gray-400">{req.id}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{req.customerName}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                        {req.locationName} <span className="text-gray-400">→</span> {req.subStoreName}
                      </p>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-900/30">
                      <p className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase mb-1">Requested Items</p>
                      <ul className="list-disc list-inside text-sm text-blue-900 dark:text-blue-100">
                        {req.items.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                    </div>

                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      <span className="font-bold text-gray-900 dark:text-white">Reason:</span> {req.reason}
                    </div>
                    {req.notes && (
                      <div className="text-sm text-gray-600 dark:text-gray-400 italic">
                        "{req.notes}"
                      </div>
                    )}
                 </div>

                 {/* Right Actions */}
                 <div className="flex flex-col justify-between items-end min-w-[200px]">
                    <div className="text-right text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center justify-end mb-1">
                        <Clock className="h-3 w-3 mr-1" /> Submitted: {req.date}
                      </div>
                      {req.targetTemp && (
                        <div className="text-xs bg-gray-100 dark:bg-slate-700 dark:text-gray-200 px-2 py-1 rounded inline-block font-mono">
                          Target: {req.targetTemp}
                        </div>
                      )}
                    </div>

                    <div className="mt-6">
                      {activeTab === 'pending' && (
                        <Button onClick={() => handleApproveClick(req)}>Approve Request</Button>
                      )}
                      {activeTab === 'approved' && (
                        <Button variant="outline">Schedule Installation</Button>
                      )}
                    </div>
                 </div>
               </div>
            </Card>
          ))}
        </div>
      </div>

      {/* APPROVE MODAL */}
      <Modal 
        isOpen={isApproveModalOpen} 
        onClose={() => setIsApproveModalOpen(false)} 
        title={`Approve Request ${selectedRequest?.id}`}
        size="lg"
      >
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsApproveModalOpen(false); }}>
           {/* Section 1: Assign Hardware */}
           <div className="bg-gray-50 dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-700">
             <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase mb-3">Assign Sensor Serial Numbers</h4>
             <div className="space-y-3">
               <Input label="Temp Probe 1 Serial" placeholder="SN-TEMP-________" />
               <Input label="Temp Probe 2 Serial" placeholder="SN-TEMP-________" />
               <Input label="Door Sensor Serial" placeholder="SN-DOOR-________" />
             </div>
           </div>

           {/* Section 2: Scheduling */}
           <div>
             <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase mb-3">Schedule Installation</h4>
             <div className="grid grid-cols-2 gap-4">
                <Input label="Date" type="date" />
                <Select label="Time Slot" options={[
                  { value: 'morning', label: 'Morning (8am - 12pm)' },
                  { value: 'afternoon', label: 'Afternoon (12pm - 4pm)' }
                ]} />
             </div>
             <div className="mt-3">
               <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Tech Notes</label>
               <textarea 
                 className="block w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary sm:text-sm" 
                 rows={2} 
                 placeholder="Instructions for technician..." 
               />
             </div>
           </div>

           {/* Section 3: Notification */}
           <div className="border-t border-gray-100 dark:border-slate-700 pt-4">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Message to Customer</label>
              <textarea 
                className="block w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary sm:text-sm mb-3" 
                rows={2} 
                defaultValue="Your request has been approved! Our technician will arrive on the scheduled date." 
              />
              <div className="flex space-x-4">
                <Checkbox label="Notify via WhatsApp" id="wa-notify" defaultChecked />
                <Checkbox label="Notify via Email" id="email-notify" defaultChecked />
              </div>
           </div>

           <div className="flex justify-end space-x-3 pt-2">
             <Button type="button" variant="secondary" onClick={() => setIsApproveModalOpen(false)}>Cancel</Button>
             <Button type="submit">Approve & Notify</Button>
           </div>
        </form>
      </Modal>
    </div>
  );
};

export default SensorRequests;