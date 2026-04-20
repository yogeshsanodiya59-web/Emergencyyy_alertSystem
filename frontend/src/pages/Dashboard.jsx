import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldAlert, AlertTriangle, PhoneCall } from 'lucide-react';
import Navigation from '../components/Navigation';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('');
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5001/api/contacts');
        setContacts(data);
      } catch (err) {
        console.error("Failed to fetch contacts", err);
      }
    };
    fetchContacts();
  }, []);

  const triggerSOS = async () => {
    setStatus('loading');
    setErrorMsg('');

    if (!navigator.geolocation) {
      setStatus('error');
      setErrorMsg('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await axios.post('http://localhost:5001/api/sos', {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setStatus('success');
          
          // Initiate phone call to the first contact
          if (contacts.length > 0) {
            window.location.href = `tel:${contacts[0].phone}`;
          }

          setTimeout(() => setStatus('idle'), 8000); // Reset after 8s
        } catch (err) {
          setStatus('error');
          setErrorMsg('Failed to send SOS. Please try again.');
        }
      },
      () => {
        setStatus('error');
        setErrorMsg('Location permission denied. Please enable location.');
      },
      { timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col pb-20">
      <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-lg mx-auto w-full">
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-display font-bold text-on_surface mb-2">SafeGuard</h1>
          <p className="text-on_surface_variant text-lg">Tap in case of emergency</p>
        </div>

        {contacts.length === 0 && status === 'idle' && (
          <div className="mb-8 bg-error_container/20 border border-error_container p-4 rounded-xl max-w-sm w-full text-center">
            <AlertTriangle className="h-6 w-6 text-error mx-auto mb-2" />
            <p className="text-on_surface font-medium mb-2">No Emergency Contact Set</p>
            <Link to="/contacts" className="text-sm bg-error text-on_error px-4 py-2 rounded-full inline-block font-medium hover:bg-error_container transition-colors">
              Add Contact Now
            </Link>
          </div>
        )}

        <div className="relative w-72 h-72 flex items-center justify-center mb-12">
          {status === 'loading' && <div className="absolute inset-0 rounded-full bg-primary/20 pulse-animation"></div>}
          
          <button
            onClick={triggerSOS}
            disabled={status === 'loading'}
            className="btn-sos relative z-10 w-56 h-56 rounded-full flex flex-col items-center justify-center text-on_primary_container shadow-[0_20px_40px_rgba(255,84,78,0.4)] hover:shadow-[0_25px_50px_rgba(255,84,78,0.6)]"
          >
            <ShieldAlert className="h-20 w-20 mb-2" />
            <span className="text-4xl font-display font-bold tracking-wider">SOS</span>
          </button>
        </div>

        {status === 'loading' && (
          <div className="bg-surface_container_high py-3 px-6 rounded-full flex items-center space-x-3 shadow-lg">
            <div className="w-2 h-2 bg-tertiary rounded-full animate-bounce"></div>
            <span className="text-tertiary font-medium">Acquiring location & sending alert...</span>
          </div>
        )}

        {status === 'success' && (
          <div className="bg-surface_container_high border border-outline_variant/20 p-6 rounded-2xl max-w-sm w-full text-center">
            <h3 className="text-2xl font-display text-primary mb-2">Help is on the way</h3>
            <p className="text-on_surface_variant mb-4">Your emergency contacts have been notified with your live location.</p>
            {contacts.length > 0 && (
              <div className="flex items-center justify-center text-tertiary bg-tertiary/10 py-2 px-4 rounded-lg">
                <PhoneCall className="h-5 w-5 mr-2" />
                <span>Calling {contacts[0].name}...</span>
              </div>
            )}
          </div>
        )}

        {status === 'error' && (
          <div className="bg-error_container p-4 rounded-xl flex items-start space-x-3 max-w-sm w-full">
            <AlertTriangle className="h-6 w-6 text-on_error_container flex-shrink-0" />
            <span className="text-on_error_container font-medium">{errorMsg}</span>
          </div>
        )}

      </div>
      <Navigation />
    </div>
  );
}
