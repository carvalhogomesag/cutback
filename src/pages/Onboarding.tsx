import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { doc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import Papa from 'papaparse';
import { Upload } from 'lucide-react';

export default function Onboarding() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // States to control steps and data
  const [step, setStep] = useState(1);
  const [bookingSystem, setBookingSystem] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Step 1: Save the booking system selection
  const handleStep1 = async () => {
    if (!bookingSystem || !user) return;
    
    try {
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        bookingSystem: bookingSystem,
        plan: 'beta',
        createdAt: serverTimestamp()
      });
      setStep(2);
    } catch (error) {
      alert("Error saving profile.");
    }
  };

  // Step 2: Process CSV and save clients
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setIsUploading(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const clientsCol = collection(db, 'clients');
          
          // Sending each client from CSV to the database
          for (const row of results.data as any) {
            // Support both snake_case and camelCase headers
            const name = row.name;
            const phone = row.phone;
            const lastVisitValue = row.last_visit || row.lastVisit;

            if (name && phone && lastVisitValue) {
              await addDoc(clientsCol, {
                userId: user.uid,
                name: name,
                phone: phone.replace(/\D/g, ''), // Clean non-numeric characters
                lastVisit: new Date(lastVisitValue),
                createdAt: serverTimestamp()
              });
            }
          }
          
          // Success: Redirect to Dashboard
          navigate('/dashboard');
        } catch (error) {
          console.error(error);
          alert("Error uploading client data.");
        } finally {
          setIsUploading(false);
        }
      }
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full">
        
        {/* Progress Indicator */}
        <div className="flex gap-2 mb-8 justify-center">
          <div className={`h-2 w-12 rounded-full ${step >= 1 ? 'bg-brand-green' : 'bg-stone-200'}`} />
          <div className={`h-2 w-12 rounded-full ${step >= 2 ? 'bg-brand-green' : 'bg-stone-200'}`} />
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold">Which system do you use?</h1>
              <p className="text-black/60 mt-2">This helps us understand how you manage your schedule.</p>
            </div>

            <select 
              value={bookingSystem}
              onChange={(e) => setBookingSystem(e.target.value)}
              className="w-full p-4 border-2 border-stone-100 rounded-xl focus:border-brand-green outline-none font-medium appearance-none bg-white"
            >
              <option value="">Select your system...</option>
              <option value="booksy">Booksy</option>
              <option value="square">Square</option>
              <option value="fresha">Fresha</option>
              <option value="spreadsheet">Spreadsheet (Excel/CSV)</option>
              <option value="other">Other / Manual</option>
            </select>

            <button
              onClick={handleStep1}
              disabled={!bookingSystem}
              className="w-full bg-brand-green text-white py-4 rounded-xl font-bold disabled:opacity-50 shadow-lg shadow-brand-green/20 hover:opacity-90 transition-all"
            >
              Continue
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold">Import your clients</h1>
              <p className="text-black/60 mt-2">Upload a CSV file with these columns: <b>name</b>, <b>phone</b>, and <b>last_visit</b>.</p>
            </div>

            <label className="border-2 border-dashed border-stone-200 rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-brand-green transition-colors bg-stone-50/50 group">
              <input 
                type="file" 
                accept=".csv" 
                className="hidden" 
                onChange={handleFileUpload}
                disabled={isUploading}
              />
              <Upload className="text-brand-green mb-4 group-hover:scale-110 transition-transform" size={48} />
              <span className="font-bold text-lg text-black">
                {isUploading ? "Uploading Data..." : "Click to upload CSV"}
              </span>
              <span className="text-sm text-black/40 mt-1">Files ending in .csv only</span>
            </label>

            <div className="bg-stone-100/50 p-5 rounded-2xl border border-black/5">
              <h4 className="text-[10px] font-black uppercase text-black/30 mb-3 tracking-widest">Expected Format:</h4>
              <div className="bg-white p-3 rounded-lg border border-black/5 shadow-sm">
                <p className="text-xs font-mono text-black/60 leading-relaxed">
                  name,phone,last_visit<br/>
                  John Doe,123456789,2024-01-15
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}