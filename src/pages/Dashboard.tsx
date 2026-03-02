import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, Timestamp, addDoc, serverTimestamp } from 'firebase/firestore';
import { differenceInDays, format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import Papa from 'papaparse';
import { 
  Users, 
  AlertTriangle, 
  DollarSign, 
  MessageSquare, 
  Copy, 
  ExternalLink,
  X,
  LogOut,
  Upload
} from 'lucide-react';

interface Client {
  id: string;
  name: string;
  phone: string;
  lastVisit: Timestamp;
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Função para buscar os clientes (colocamos fora para poder chamar de novo após o upload)
  const fetchClients = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const q = query(collection(db, 'clients'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const clientsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Client[];
      setClients(clientsData);
    } catch (error) {
      console.error("Error fetching clients:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, [user]);

  // Lógica de Novo Upload Direto no Dashboard
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setIsUploading(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase(),
      complete: async (results) => {
        try {
          const clientsCol = collection(db, 'clients');
          let count = 0;
          
          for (const row of results.data as any) {
            const name = row.name || row.nome || row['client name'];
            const phone = row.phone || row.telefone || row.whatsapp;
            const lastVisitValue = row.last_visit || row.lastvisit || row['last visit'];

            if (name && phone && lastVisitValue) {
              const date = new Date(lastVisitValue);
              if (!isNaN(date.getTime())) {
                await addDoc(clientsCol, {
                  userId: user.uid,
                  name: name.trim(),
                  phone: phone.toString().replace(/\D/g, ''), 
                  lastVisit: Timestamp.fromDate(date),
                  createdAt: serverTimestamp()
                });
                count++;
              }
            }
          }
          alert(`Successfully imported ${count} clients!`);
          fetchClients(); // Atualiza a lista na tela na hora!
        } catch (error) {
          alert("Error saving data. Check your CSV format.");
        } finally {
          setIsUploading(false);
          if (fileInputRef.current) fileInputRef.current.value = ''; // Limpa o campo
        }
      }
    });
  };

  const inactiveClients = clients.filter(client => {
    const days = differenceInDays(new Date(), client.lastVisit.toDate());
    return days >= 30;
  });

  const stats = {
    total: clients.length,
    inactive: inactiveClients.length,
    lostRevenue: inactiveClients.length * 40 * 12
  };

  const messageTemplate = (name: string) => `Hey ${name}, it's been a while since your last cut. Ready for a fresh look?`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  const openWhatsApp = (phone: string, name: string) => {
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(messageTemplate(name))}`;
    window.open(url, '_blank');
  };

  if (loading && clients.length === 0) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-green"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex">
      <aside className="w-64 bg-white border-r border-black/5 p-6 hidden md:flex flex-col">
        <span className="text-2xl font-bold tracking-tighter mb-10">
          Cut<span className="text-brand-green">Back</span>
        </span>
        <nav className="space-y-1 flex-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-brand-green/10 text-brand-green rounded-lg font-bold text-sm">
            <Users size={18} /> At-Risk Clients
          </button>
        </nav>
        <button onClick={() => logout()} className="flex items-center gap-2 text-black/40 hover:text-red-500 font-medium text-sm transition-colors pt-4 border-t border-black/5">
          <LogOut size={16} /> Sign Out
        </button>
      </aside>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-black">Retention Dashboard</h1>
            <p className="text-black/50 text-sm font-medium">Manage your client re-engagement.</p>
          </div>
          
          {/* BOTÃO DE NOVO UPLOAD */}
          <div>
            <input 
              type="file" 
              accept=".csv" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="bg-black text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-zinc-800 transition-all shadow-sm disabled:opacity-50"
            >
              <Upload size={16} /> {isUploading ? "Uploading..." : "Import CSV"}
            </button>
          </div>
        </header>

        {/* Mantenha o restante dos Cards e Tabela igual ao anterior... */}
        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-500"><Users size={20} /></div>
            </div>
            <p className="text-black/50 text-xs font-bold uppercase tracking-wider">Total Clients</p>
            <p className="text-3xl font-bold mt-1">{stats.total}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-amber-50 rounded-lg text-amber-500"><AlertTriangle size={20} /></div>
            </div>
            <p className="text-black/50 text-xs font-bold uppercase tracking-wider">Inactive (+30 days)</p>
            <p className="text-3xl font-bold mt-1 text-amber-600">{stats.inactive}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-green/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-brand-green/10 rounded-lg text-brand-green"><DollarSign size={20} /></div>
            </div>
            <p className="text-black/50 text-xs font-bold uppercase tracking-wider">At-Risk Revenue (Yearly)</p>
            <p className="text-3xl font-bold mt-1 text-brand-green">
              ${stats.lostRevenue.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Inactive Clients Table */}
        <div className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden">
          {clients.length === 0 ? (
            <div className="p-20 text-center">
              <p className="text-black/40 font-medium">No clients found. Please import your CSV file.</p>
            </div>
          ) : (
            <>
              <div className="p-6 border-b border-black/5">
                <h3 className="font-bold text-lg">Action Required</h3>
                <p className="text-sm text-black/40 font-medium">Clients who haven't booked in over 30 days.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-stone-50/50 text-[11px] uppercase tracking-widest font-bold text-black/40">
                      <th className="px-6 py-4">Client</th>
                      <th className="px-6 py-4">Last Visit</th>
                      <th className="px-6 py-4 text-center">Days Absent</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {inactiveClients.map((client) => {
                      const daysSince = differenceInDays(new Date(), client.lastVisit.toDate());
                      return (
                        <tr key={client.id} className="hover:bg-stone-50 transition-colors">
                          <td className="px-6 py-4 text-sm font-semibold">{client.name}</td>
                          <td className="px-6 py-4 text-sm text-black/60">
                            {format(client.lastVisit.toDate(), 'MMM dd, yyyy')}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                              daysSince > 60 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                            }`}>
                              {daysSince} days
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button onClick={() => setSelectedClient(client)} className="text-brand-green hover:bg-brand-green/5 px-3 py-1 rounded-md text-sm font-bold transition-all inline-flex items-center gap-1">
                              <MessageSquare size={14} /> Recover
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Modal de Mensagem igual ao anterior... */}
      <AnimatePresence>
        {selectedClient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedClient(null)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl w-full max-w-md p-8 relative z-10 shadow-2xl">
              <button onClick={() => setSelectedClient(null)} className="absolute top-4 right-4 text-black/20 hover:text-black"><X size={20} /></button>
              <h3 className="text-xl font-bold mb-2">Recovery Message</h3>
              <p className="text-sm text-black/40 mb-6">Send this invite to {selectedClient.name}.</p>
              <div className="bg-stone-50 p-6 rounded-xl border border-black/5 italic text-black/70 mb-8 italic">"{messageTemplate(selectedClient.name)}"</div>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => copyToClipboard(messageTemplate(selectedClient.name))} className="flex items-center justify-center gap-2 py-3 border border-black/10 rounded-xl font-bold text-sm hover:bg-stone-50 transition-all"><Copy size={16} /> Copy Text</button>
                <button onClick={() => openWhatsApp(selectedClient.phone, selectedClient.name)} className="flex items-center justify-center gap-2 py-3 bg-brand-green text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-brand-green/20"><ExternalLink size={16} /> Open WhatsApp</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}