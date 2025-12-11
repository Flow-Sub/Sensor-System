import React from 'react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Toggle from '../../components/ui/Toggle';

const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>

      <Card title="Profile Information">
         <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="First Name" defaultValue="John" />
              <Input label="Last Name" defaultValue="Doe" />
            </div>
            <Input label="Email Address" defaultValue="user@company.com" readOnly className="bg-gray-100" />
            <Input label="Phone Number" defaultValue="(555) 123-4567" />
            <div className="pt-2">
              <Button>Save Changes</Button>
            </div>
         </form>
      </Card>

      <Card title="Security">
         <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Password</h3>
                <p className="text-sm text-gray-500">Last changed 3 months ago</p>
              </div>
              <Button variant="outline" size="sm">Change Password</Button>
            </div>
         </div>
      </Card>

      <Card title="Notification Preferences">
         <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
               <div>
                  <h3 className="text-sm font-medium text-gray-900">Global Alerts Enabled</h3>
                  <p className="text-sm text-gray-500">Master switch for all notifications</p>
               </div>
               <Toggle checked={true} onChange={() => {}} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Email Notifications</h4>
                  <p className="text-sm text-gray-500 mb-2">Sent to user@company.com</p>
                  <p className="text-xs font-bold text-gray-700">24 sent this month</p>
               </div>
               <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">WhatsApp Notifications</h4>
                  <p className="text-sm text-gray-500 mb-2">Sent to (555) 123-4567</p>
                  <p className="text-xs font-bold text-gray-700">12 sent this month</p>
               </div>
            </div>
         </div>
      </Card>
    </div>
  );
};

export default Settings;