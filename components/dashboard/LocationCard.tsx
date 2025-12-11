import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Box, Thermometer } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Location } from '../../types';

interface LocationCardProps {
  location: Location;
}

const LocationCard: React.FC<LocationCardProps> = ({ location }) => {
  const sensorCount = location.subStores.reduce((acc, sub) => acc + sub.sensors.length, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'good': return <Badge variant="success">Normal</Badge>;
      case 'warning': return <Badge variant="warning">Warning</Badge>;
      case 'critical': return <Badge variant="danger">Critical</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  return (
    <Link to={`/dashboard/locations/${location.id}`} className="block h-full">
      <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-t-4 border-t-gray-200 dark:border-t-slate-700 hover:border-t-primary dark:hover:border-t-primary">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{location.name}</h3>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
              <MapPin className="h-3 w-3 mr-1" />
              {location.address}
            </div>
          </div>
          {getStatusBadge(location.status)}
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-50 dark:bg-slate-700/50 p-3 rounded-lg flex items-center space-x-3 transition-colors">
             <Box className="h-5 w-5 text-gray-400 dark:text-gray-500" />
             <div>
               <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">Sub-Stores</p>
               <p className="font-bold text-gray-900 dark:text-white">{location.subStores.length}</p>
             </div>
          </div>
          <div className="bg-gray-50 dark:bg-slate-700/50 p-3 rounded-lg flex items-center space-x-3 transition-colors">
             <Thermometer className="h-5 w-5 text-gray-400 dark:text-gray-500" />
             <div>
               <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">Sensors</p>
               <p className="font-bold text-gray-900 dark:text-white">{sensorCount}</p>
             </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default LocationCard;