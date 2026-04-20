import { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, MapPin, XCircle } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function History() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5001/api/sos/history');
      setAlerts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const cancelAlert = async (id) => {
    try {
      await axios.put(`http://localhost:5001/api/sos/${id}/cancel`);
      fetchAlerts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-surface pb-24">
      <div className="pt-12 px-6 max-w-lg mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-display text-on_surface mb-1">Alert History</h1>
          <p className="text-on_surface_variant text-sm">Timeline of your previous SOS triggers</p>
        </div>

        <div className="space-y-4">
          {alerts.length === 0 ? (
            <div className="text-center py-12 bg-surface_container_low rounded-[24px] border border-outline_variant/5">
              <Clock className="h-12 w-12 text-on_surface_variant/50 mx-auto mb-3" />
              <p className="text-on_surface_variant">No alerts triggered yet.</p>
            </div>
          ) : (
            alerts.map((alert) => (
              <div key={alert._id} className="bg-surface_container_low p-5 rounded-[24px] border border-outline_variant/5 relative overflow-hidden">
                <div className={`absolute left-0 top-0 w-1.5 h-full ${alert.status === 'sent' ? 'bg-primary' : 'bg-surface_container_highest'}`}></div>
                <div className="pl-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className={`text-xs font-bold uppercase tracking-wider ${alert.status === 'sent' ? 'text-primary' : 'text-on_surface_variant'}`}>
                        {alert.status}
                      </span>
                      <p className="text-sm text-on_surface_variant mt-1">
                        {new Date(alert.createdAt).toLocaleString()}
                      </p>
                    </div>
                    {alert.status === 'sent' && (
                      <button 
                        onClick={() => cancelAlert(alert._id)}
                        className="text-xs bg-surface_container_highest hover:bg-surface_container px-3 py-1.5 rounded-full text-on_surface_variant flex items-center transition-colors"
                      >
                        <XCircle className="h-3 w-3 mr-1" /> Cancel
                      </button>
                    )}
                  </div>
                  
                  <a 
                    href={`https://www.google.com/maps?q=${alert.location.latitude},${alert.location.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-tertiary hover:text-tertiary_container bg-tertiary/10 px-3 py-2 rounded-lg transition-colors"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    View Location on Map
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Navigation />
    </div>
  );
}
