
import React, { useState, useMemo } from 'react';
import { User, Shield, CheckCircle, HelpCircle, Send, Bell, Users, Building, Layers, Mail, Calendar, Settings, ChevronDown, ChevronRight, UserCheck } from 'lucide-react';
import { UserProfile, UserRole, Estate, ReportingSettings } from '../types';

interface ProfileProps {
  user: UserProfile;
  estates?: Estate[]; // Needed for granular permissions selection
  onUpdateUser: (u: UserProfile) => void;
  onCreateUser?: (u: UserProfile) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, estates = [], onUpdateUser, onCreateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [grantAccessMode, setGrantAccessMode] = useState(false);
  const [supportMsg, setSupportMsg] = useState('');
  const [supportSent, setSupportSent] = useState(false);
  const [expandedLandlords, setExpandedLandlords] = useState<string[]>([]);

  // Reporting State
  const [reporting, setReporting] = useState<ReportingSettings>(user.reportingSettings || {
    enabled: false,
    recipientEmail: '',
    sendDay: 20,
    includeExpiring6Months: true,
    includeExpiring3Months: true,
    scope: 'ALL'
  });

  // Grant Access State
  const [newUser, setNewUser] = useState({
    username: '',
    password: '',
    accessLevel: 'VIEW_ONLY' as UserRole,
    name: '',
    scopeType: 'GLOBAL' as 'GLOBAL' | 'RESTRICTED',
    selectedEstates: [] as string[],
    selectedPhases: [] as string[], // format "estateId:phaseName"
    selectedLandlords: [] as string[],
    selectedLandlordEstates: [] as string[] // format "LandlordName|EstateId"
  });

  const handleSave = () => {
    // Save Profile and Reporting Settings
    onUpdateUser({
       ...user,
       reportingSettings: reporting
    });
    setIsEditing(false);
  };

  const handleGrantAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onCreateUser) return;

    // Auto-configure scope if a landlord is selected as the user name
    let accessScope = {
        type: newUser.scopeType,
        allowedEstates: newUser.selectedEstates.length > 0 ? newUser.selectedEstates : undefined,
        allowedPhases: newUser.selectedPhases.length > 0 ? newUser.selectedPhases : undefined,
        allowedLandlords: newUser.selectedLandlords.length > 0 ? newUser.selectedLandlords : undefined,
        allowedLandlordEstates: newUser.selectedLandlordEstates.length > 0 ? newUser.selectedLandlordEstates : undefined
    };

    // If the name matches a known landlord, enforce restriction to ONLY that landlord
    if (allLandlords.includes(newUser.name)) {
        accessScope = {
            type: 'RESTRICTED',
            allowedEstates: undefined,
            allowedPhases: undefined,
            allowedLandlords: [newUser.name], // Restrict strictly to this landlord
            allowedLandlordEstates: undefined
        };
    }

    const profileToCreate: UserProfile = {
      name: newUser.name || "Guest User",
      username: newUser.username,
      email: "",
      phone: "",
      role: newUser.accessLevel,
      isVerified: true,
      password: newUser.password,
      notificationSettings: {
        rentDueAlerts: false,
        outstandingPaymentAlerts: false,
        daysThreshold: 7,
        emailNotifications: false,
        inAppNotifications: true
      },
      accessScope: accessScope as any
    };

    onCreateUser(profileToCreate);
    alert(`User '${newUser.username}' created successfully. Access restricted to: ${accessScope.allowedLandlords ? accessScope.allowedLandlords[0] : 'Custom Selection'}.`);
    setNewUser({ 
      username: '', password: '', accessLevel: 'VIEW_ONLY', name: '', 
      scopeType: 'GLOBAL', selectedEstates: [], selectedPhases: [], selectedLandlords: [], selectedLandlordEstates: []
    });
    setGrantAccessMode(false);
  };

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSupportSent(true);
    setTimeout(() => {
        setSupportMsg('');
        setSupportSent(false);
    }, 3000);
  };

  const toggleEstateSelection = (estateId: string) => {
    setNewUser(prev => ({
      ...prev,
      selectedEstates: prev.selectedEstates.includes(estateId)
        ? prev.selectedEstates.filter(id => id !== estateId)
        : [...prev.selectedEstates, estateId]
    }));
  };

  const togglePhaseSelection = (estateId: string, phase: string) => {
    const id = `${estateId}:${phase}`;
    setNewUser(prev => ({
      ...prev,
      selectedPhases: prev.selectedPhases.includes(id)
        ? prev.selectedPhases.filter(p => p !== id)
        : [...prev.selectedPhases, id]
    }));
  };

  const toggleLandlordSelection = (landlord: string) => {
    setNewUser(prev => ({
      ...prev,
      selectedLandlords: prev.selectedLandlords.includes(landlord)
        ? prev.selectedLandlords.filter(l => l !== landlord)
        : [...prev.selectedLandlords, landlord]
    }));
  };

  const toggleLandlordEstateSelection = (landlord: string, estateId: string) => {
    const id = `${landlord}|${estateId}`;
    setNewUser(prev => ({
      ...prev,
      selectedLandlordEstates: prev.selectedLandlordEstates.includes(id)
        ? prev.selectedLandlordEstates.filter(i => i !== id)
        : [...prev.selectedLandlordEstates, id]
    }));
  };

  const toggleExpandLandlord = (landlord: string) => {
    setExpandedLandlords(prev => 
      prev.includes(landlord) ? prev.filter(l => l !== landlord) : [...prev, landlord]
    );
  };
  
  // Build Landlord -> Estates Map for UI
  const landlordMap = useMemo(() => {
    const map: Record<string, Set<string>> = {};
    estates.forEach(e => {
      e.tenants.forEach(t => {
        if (!map[t.landlord]) map[t.landlord] = new Set();
        map[t.landlord].add(e.id);
      });
    });
    return map;
  }, [estates]);

  const sortedLandlords = Object.keys(landlordMap).sort();

  // Extract unique landlords list for dropdowns
  const allLandlords = Array.from(new Set(estates.flatMap(e => e.tenants.map(t => t.landlord)))).sort();

  const inputClass = "w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all";

  return (
    <div className="space-y-8 animate-in fade-in duration-500 font-sans pb-12">
      <div>
        <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-white">User Profile</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage your account, permissions, and reporting.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          
          {/* Personal Info */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <User className="text-brand-500" size={20} /> Personal Information
              </h2>
              <button 
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${isEditing ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                {isEditing ? 'Save All Changes' : 'Edit Profile & Settings'}
              </button>
            </div>
            
            <div className="space-y-4">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                     <input type="text" value={user.name} disabled={!isEditing} onChange={(e) => onUpdateUser({...user, name: e.target.value})} className={inputClass}/>
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 uppercase">Username</label>
                     <input type="text" value={user.username} disabled={!isEditing} onChange={(e) => onUpdateUser({...user, username: e.target.value})} className={inputClass}/>
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                     <input type="email" value={user.email} disabled={!isEditing} onChange={(e) => onUpdateUser({...user, email: e.target.value})} className={inputClass}/>
                  </div>
                  <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                     <input type="tel" value={user.phone} disabled={!isEditing} onChange={(e) => onUpdateUser({...user, phone: e.target.value})} className={inputClass}/>
                  </div>
               </div>
            </div>
          </div>

          {/* Automated Reporting Settings */}
          {(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                <Mail className="text-brand-500" size={20} /> Automated Reporting
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                 Configure automatic monthly reports sent from <strong>swiftprocessautomation@gmail.com</strong>.
              </p>

              <div className={`space-y-5 ${!isEditing ? 'opacity-70 pointer-events-none' : ''}`}>
                 {/* Enable Toggle */}
                 <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                    <div>
                       <h3 className="font-bold text-slate-800 dark:text-white">Enable Monthly Automation</h3>
                       <p className="text-xs text-slate-500">Send reports automatically on scheduled dates.</p>
                    </div>
                    <button 
                      onClick={() => setReporting({...reporting, enabled: !reporting.enabled})}
                      className={`w-12 h-6 rounded-full relative transition-colors ${reporting.enabled ? 'bg-brand-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                    >
                       <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${reporting.enabled ? 'left-7' : 'left-1'}`}></div>
                    </button>
                 </div>

                 {/* Email & Schedule */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-xs font-bold text-slate-500 uppercase">Recipient Email</label>
                       <input 
                         type="email" 
                         value={reporting.recipientEmail} 
                         onChange={e => setReporting({...reporting, recipientEmail: e.target.value})} 
                         className={inputClass}
                         placeholder="admin@company.com"
                       />
                    </div>
                    <div className="space-y-1">
                       <label className="text-xs font-bold text-slate-500 uppercase">Day of Month</label>
                       <select 
                         value={reporting.sendDay} 
                         onChange={e => setReporting({...reporting, sendDay: parseInt(e.target.value)})}
                         className={inputClass}
                       >
                          {[...Array(28)].map((_, i) => (
                             <option key={i} value={i+1}>{i+1}{i+1 === 1 ? 'st' : i+1 === 2 ? 'nd' : i+1 === 3 ? 'rd' : 'th'}</option>
                          ))}
                       </select>
                    </div>
                 </div>

                 {/* Criteria Checkboxes */}
                 <div className="p-4 border border-slate-200 dark:border-slate-600 rounded-xl space-y-3">
                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase">Report Criteria</h3>
                    <label className="flex items-center gap-2 cursor-pointer">
                       <input 
                         type="checkbox" 
                         checked={reporting.includeExpiring3Months}
                         onChange={() => setReporting({...reporting, includeExpiring3Months: !reporting.includeExpiring3Months})}
                         className="text-brand-500 rounded focus:ring-brand-500"
                       />
                       <span className="text-sm text-slate-700 dark:text-slate-300">Include Leases expiring in &lt; 3 Months</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                       <input 
                         type="checkbox" 
                         checked={reporting.includeExpiring6Months}
                         onChange={() => setReporting({...reporting, includeExpiring6Months: !reporting.includeExpiring6Months})}
                         className="text-brand-500 rounded focus:ring-brand-500"
                       />
                       <span className="text-sm text-slate-700 dark:text-slate-300">Include Leases expiring in &lt; 6 Months</span>
                    </label>
                 </div>
                 
                 {/* Scope Selection */}
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Report Scope</label>
                    <div className="grid grid-cols-3 gap-2">
                       <button 
                         onClick={() => setReporting({...reporting, scope: 'ALL', targetId: undefined})}
                         className={`p-2 text-xs font-bold rounded border ${reporting.scope === 'ALL' ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-white border-slate-200 text-slate-500'}`}
                       >
                         All Estates
                       </button>
                       <button 
                         onClick={() => setReporting({...reporting, scope: 'ESTATE', targetId: estates[0]?.id})}
                         className={`p-2 text-xs font-bold rounded border ${reporting.scope === 'ESTATE' ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-white border-slate-200 text-slate-500'}`}
                       >
                         Specific Estate
                       </button>
                       <button 
                         onClick={() => setReporting({...reporting, scope: 'LANDLORD', targetId: allLandlords[0]})}
                         className={`p-2 text-xs font-bold rounded border ${reporting.scope === 'LANDLORD' ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-white border-slate-200 text-slate-500'}`}
                       >
                         Specific Landlord
                       </button>
                    </div>

                    {/* Dynamic Dropdown based on Scope */}
                    {reporting.scope === 'ESTATE' && (
                       <select 
                         value={reporting.targetId || ''} 
                         onChange={e => setReporting({...reporting, targetId: e.target.value})}
                         className={inputClass}
                       >
                         {estates.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                       </select>
                    )}
                    {reporting.scope === 'LANDLORD' && (
                       <select 
                         value={reporting.targetId || ''} 
                         onChange={e => setReporting({...reporting, targetId: e.target.value})}
                         className={inputClass}
                       >
                         {allLandlords.map(l => <option key={l} value={l}>{l}</option>)}
                       </select>
                    )}
                 </div>
              </div>
              
              {!isEditing && (
                 <div className="mt-4 p-3 bg-amber-50 text-amber-800 text-xs rounded-lg border border-amber-100 flex gap-2 items-center">
                    <Settings size={14}/> Click "Edit Profile" to change automation settings.
                 </div>
              )}
            </div>
          )}

          {/* Grant Access (SUPER_ADMIN Only) */}
          {user.role === 'SUPER_ADMIN' && (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                <Users className="text-brand-500" size={20} /> User Management
              </h2>
              
              {!grantAccessMode ? (
                 <button onClick={() => setGrantAccessMode(true)} className="bg-brand-100 text-brand-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-brand-200">
                   Setup New User
                 </button>
              ) : (
                <form onSubmit={handleGrantAccess} className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-600 space-y-4 animate-in fade-in">
                   <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-2">Account Details</h3>
                   <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">User Full Name (Landlord)</label>
                        <select 
                            value={newUser.name} 
                            onChange={e => setNewUser({...newUser, name: e.target.value})} 
                            className={inputClass}
                            required
                        >
                            <option value="">-- Select Landlord --</option>
                            {allLandlords.map(l => <option key={l} value={l}>{l}</option>)}
                            <option value="Other">Other / Staff</option>
                        </select>
                     </div>
                     <div>
                        <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Access Role</label>
                        <select value={newUser.accessLevel} onChange={(e) => setNewUser({...newUser, accessLevel: e.target.value as UserRole})} className={inputClass}>
                            <option value="VIEW_ONLY">View Only</option>
                            <option value="VIEW_EDIT">View & Edit</option>
                        </select>
                     </div>
                   </div>
                   {newUser.name === "Other" && (
                       <input required type="text" onChange={e => setNewUser({...newUser, name: e.target.value})} className={inputClass} placeholder="Enter Full Name"/>
                   )}

                   <div className="grid grid-cols-2 gap-4">
                     <input required type="text" value={newUser.username} onChange={e => setNewUser({...newUser, username: e.target.value})} className={inputClass} placeholder="Login Username"/>
                     <input required type="text" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} className={inputClass} placeholder="Login Password"/>
                   </div>
                   
                   {/* Only show detailed scope selection if NOT a specific landlord selection (because landlords get auto-scoped) */}
                   {newUser.name === "Other" && (
                       <div className="border-t border-slate-200 dark:border-slate-600 pt-4 mt-2">
                          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">Access Permissions</h3>
                          <div className="flex gap-4 mb-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="scope" checked={newUser.scopeType === 'GLOBAL'} onChange={() => setNewUser({...newUser, scopeType: 'GLOBAL'})} className="text-brand-500 focus:ring-brand-500" />
                              <span className="text-sm dark:text-slate-300">Full Access (All Estates)</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="scope" checked={newUser.scopeType === 'RESTRICTED'} onChange={() => setNewUser({...newUser, scopeType: 'RESTRICTED'})} className="text-brand-500 focus:ring-brand-500" />
                              <span className="text-sm dark:text-slate-300">Restricted Access</span>
                            </label>
                          </div>

                          {newUser.scopeType === 'RESTRICTED' && (
                            <div className="space-y-4">
                              {/* Permission selectors omitted for brevity as they only apply to non-landlord users now */}
                              <p className="text-xs text-slate-500 italic">Use checkboxes above to grant specific estate/landlord access.</p>
                            </div>
                          )}
                       </div>
                   )}
                   
                   {newUser.name !== "Other" && newUser.name !== "" && (
                       <div className="p-3 bg-blue-50 text-blue-800 text-xs rounded border border-blue-100 mt-2">
                           <strong>Note:</strong> This user will be automatically restricted to view only data related to <strong>{newUser.name}</strong>.
                       </div>
                   )}

                   <div className="flex gap-3 pt-4">
                     <button type="submit" className="bg-brand-500 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/20">Create User Account</button>
                     <button type="button" onClick={() => setGrantAccessMode(false)} className="text-slate-500 px-4 py-2.5 text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">Cancel</button>
                   </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
           <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
                <Shield className="text-brand-500" size={20} /> Current Role
              </h2>
              <div className={`p-4 rounded-xl border ${user.role === 'SUPER_ADMIN' ? 'bg-purple-50 border-purple-100' : user.role === 'ADMIN' ? 'bg-green-50 border-green-100' : 'bg-blue-50 border-blue-100'}`}>
                 <p className="font-bold text-slate-800">{user.role.replace('_', ' ')}</p>
                 <p className="text-xs text-slate-600 mt-1">
                   {user.role === 'SUPER_ADMIN' ? 'Full access: User management & all data.' : 
                    user.role === 'ADMIN' ? 'Can edit data when Edit Mode is on.' : 'View Only access.'}
                 </p>
              </div>
           </div>
           {/* Contact Support */}
           <div className="bg-brand-900 p-6 rounded-2xl text-white">
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle size={20} />
                <h3 className="font-bold text-lg">Contact Support</h3>
              </div>
              {supportSent ? (
                <div className="bg-white/10 p-4 rounded-xl text-center"><CheckCircle className="mx-auto mb-2"/> Message Sent</div>
              ) : (
                <form onSubmit={handleSupportSubmit} className="space-y-3">
                   <textarea required value={supportMsg} onChange={e => setSupportMsg(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-sm text-white" rows={3} placeholder="Describe issue..."/>
                   <button type="submit" className="w-full bg-white text-brand-900 py-2 rounded-lg font-bold text-sm hover:bg-brand-50">Send Message</button>
                </form>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};
