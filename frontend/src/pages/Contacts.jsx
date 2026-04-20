import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Plus, Trash2 } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [relation, setRelation] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5001/api/contacts');
      setContacts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const addContact = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/contacts', { name, phone, email, relation });
      setName('');
      setPhone('');
      setEmail('');
      setRelation('');
      setShowForm(false);
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteContact = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/contacts/${id}`);
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-surface pb-24">
      <div className="pt-12 px-6 max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display text-on_surface mb-1">Emergency Contacts</h1>
            <p className="text-on_surface_variant text-sm">People who will be notified when you trigger SOS</p>
          </div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="p-3 bg-surface_container_high rounded-full text-primary hover:bg-surface_container_highest transition-colors"
          >
            <Plus className="h-6 w-6" />
          </button>
        </div>

        {showForm && (
          <div className="bg-surface_container_low p-6 rounded-[24px] mb-8 border border-outline_variant/10">
            <h3 className="text-lg font-medium text-on_surface mb-4">Add New Contact</h3>
            <form onSubmit={addContact} className="space-y-4">
              <input type="text" placeholder="Name" required value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 bg-surface_container_highest rounded-xl text-on_surface focus:ring-2 focus:ring-primary outline-none" />
              <div>
                <input type="tel" placeholder="Phone (e.g. +917049792735)" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-3 bg-surface_container_highest rounded-xl text-on_surface focus:ring-2 focus:ring-primary outline-none" />
                <p className="text-xs text-on_surface_variant mt-1 ml-1">⚠️ Include country code: +91 for India, +1 for US</p>
              </div>
              <input type="email" placeholder="Email Address" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-surface_container_highest rounded-xl text-on_surface focus:ring-2 focus:ring-primary outline-none" />
              <input type="text" placeholder="Relation (e.g. Brother)" value={relation} onChange={(e) => setRelation(e.target.value)} className="w-full px-4 py-3 bg-surface_container_highest rounded-xl text-on_surface focus:ring-2 focus:ring-primary outline-none" />
              <div className="flex space-x-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-full text-on_surface_variant bg-surface_container_highest hover:bg-surface_container">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-full text-on_primary_container bg-primary hover:bg-primary_container shadow-[0_4px_14px_0_rgba(255,84,78,0.2)]">Save</button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {contacts.length === 0 && !showForm ? (
            <div className="text-center py-12 bg-surface_container_low rounded-[24px] border border-outline_variant/5">
              <Users className="h-12 w-12 text-on_surface_variant/50 mx-auto mb-3" />
              <p className="text-on_surface_variant">No emergency contacts added yet.</p>
            </div>
          ) : (
            contacts.map((contact) => (
              <div key={contact._id} className="bg-surface_container_low p-5 rounded-[24px] flex items-center justify-between border border-outline_variant/5">
                <div>
                  <h4 className="text-lg font-medium text-on_surface">{contact.name}</h4>
                  <p className="text-on_surface_variant text-sm mt-0.5">{contact.phone}</p>
                  <p className="text-on_surface_variant text-xs mt-0.5">{contact.email}</p>
                  {contact.relation && <span className="inline-block mt-2 text-xs font-medium px-2 py-1 bg-surface_container_highest text-on_surface_variant rounded-md">{contact.relation}</span>}
                </div>
                <button onClick={() => deleteContact(contact._id)} className="p-3 text-on_surface_variant hover:text-error transition-colors rounded-full bg-surface_container hover:bg-error_container/20">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <Navigation />
    </div>
  );
}
