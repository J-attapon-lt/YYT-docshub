import React, { useState, useEffect } from 'react';
import { 
  Menu, Search, BookOpen, ChevronRight, 
  Car, Users, Package, Truck, Scale, FileText, X, 
  AlertCircle, CheckCircle2, History, ArrowLeft, 
  Settings, MonitorSmartphone, LayoutGrid, Printer, Calculator,
  Plus, Edit, Trash2, Save, MapPin, ShieldAlert, Warehouse, Shield,
  Lock, Mail, LogOut
} from 'lucide-react';

// ==========================================
// 1. Firebase Backend Setup (Cloud Database)
// ==========================================
import { initializeApp } from 'firebase/app';
import { 
  getAuth, signInWithCustomToken, signInAnonymously, onAuthStateChanged,
  signInWithEmailAndPassword, signOut 
} from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot } from 'firebase/firestore';

const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
const app = firebaseConfig && Object.keys(firebaseConfig).length > 0 ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'akrivis-docs';

// ==========================================
// Component: โลโก้บริษัท (Company Logo)
// ==========================================
const CompanyLogo = ({ className = "", textClassName = "text-white" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    {/* วิธีใส่โลโก้จริง: ลบแท็ก <div className="w-10...">...</div> นี้ออก 
      แล้วใช้แท็ก <img src="/logo.png" alt="Company Logo" className="h-10 w-auto object-contain" /> แทน 
    */}
    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md flex-shrink-0">
      <span className="text-blue-900 font-black text-xl tracking-tighter">YY</span>
    </div>
    
    <div className={`flex flex-col ${textClassName}`}>
      <span className="font-extrabold text-lg leading-tight tracking-wide uppercase">Yang Yuen</span>
      <span className="text-[10px] opacity-80 leading-tight tracking-widest uppercase">Technology</span>
    </div>
  </div>
);

// ข้อมูลตั้งต้น
const seedDocument = {
  id: 'akrivis-warehouse',
  title: 'คู่มือระบบบริหารคลังสินค้า (Akrivis)',
  description: 'คู่มือฉบับสมบูรณ์ครอบคลุมการจัดการลูกค้า ยานพาหนะ คลังสินค้า และกระบวนการซื้อ-ขาย',
  iconName: 'Warehouse',
  color: 'bg-blue-700',
  sections: [
    {
      id: 'intro',
      title: '1. แนะนำเอกสารและผู้ใช้งาน',
      content: `
        <p>เอกสารฉบับนี้ครอบคลุมการทำงานระบบบริหารคลังสินค้าโรงงานยาง <strong>Akrivis</strong> ในส่วนของการจัดการข้อมูลลูกค้า, ยานพาหนะ, พาเลท, จัดการคลังสินค้า, การซื้อ-ขายผ่านตาชั่งใหญ่และเล็ก, การโหลดสินค้า และการตรวจสอบผลต่างน้ำหนักเพื่อแจ้งเตือนผ่าน Telegram</p>
        <h3 style="color:#1e3a8a; font-weight:bold; font-size: 1.25rem; margin-top:20px; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px;">ผู้ใช้งานระบบและสิทธิ์การเข้าถึง</h3>
        <ul style="margin-top: 10px;">
          <li><strong>พนักงานตาชั่งใหญ่:</strong> ผู้ใช้งานที่ได้รับสิทธิ์ <code>truck_scale</code></li>
          <li><strong>พนักงานตาชั่งเล็ก:</strong> ผู้ใช้งานที่ได้รับสิทธิ์ <code>pallet_scale</code></li>
          <li><strong>พนักงานขาย:</strong> ผู้ใช้งานที่ได้รับสิทธิ์ <code>sale</code></li>
        </ul>
      `
    }
  ]
};

// ==========================================
// Component: Admin Login View (หน้าล็อกอินแอดมิน)
// ==========================================
const AdminLogin = ({ onBack, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!auth) return setError('ไม่พบการเชื่อมต่อระบบ Auth');
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onSuccess();
    } catch (err) {
      console.error(err);
      setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 relative">
      {/* Background Top Half */}
      <div className="absolute top-0 left-0 w-full h-1/3 bg-blue-900 z-0"></div>

      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-10">
        <div className="bg-blue-900 text-white p-8 text-center border-b border-blue-800">
          <div className="flex justify-center mb-6">
            <CompanyLogo textClassName="text-white" />
          </div>
          <h2 className="text-xl font-bold">เข้าสู่ระบบหลังบ้าน</h2>
          <p className="text-blue-200 text-sm mt-1">Admin Dashboard Login</p>
        </div>
        
        <form onSubmit={handleLogin} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">อีเมลแอดมิน</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  placeholder="admin@akrivis.app"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">รหัสผ่าน</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? 'กำลังตรวจสอบ...' : 'เข้าสู่ระบบ'}
            </button>
            <button 
              type="button"
              onClick={onBack}
              className="w-full bg-white text-gray-600 font-medium py-3 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all"
            >
              ยกเลิกและกลับหน้าหลัก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// Component: Home View (หน้าแรก)
// ==========================================
const HomeView = ({ docs, onSelectDoc, onOpenAdmin }) => {
  const [search, setSearch] = useState('');

  const filteredDocs = docs.filter(doc => 
    doc.title.toLowerCase().includes(search.toLowerCase()) || 
    doc.description.toLowerCase().includes(search.toLowerCase())
  );

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'Warehouse': return <Warehouse className="w-8 h-8" />;
      case 'MonitorSmartphone': return <MonitorSmartphone className="w-8 h-8" />;
      case 'Settings': return <Settings className="w-8 h-8" />;
      default: return <BookOpen className="w-8 h-8" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative">
      
      {/* Top Navbar */}
      <nav className="absolute top-0 left-0 w-full p-4 md:p-6 flex justify-between items-center z-50">
        <CompanyLogo textClassName="text-white" />
        <button 
          onClick={onOpenAdmin}
          className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/20 transition-all shadow-sm text-sm font-medium"
        >
          <Shield className="w-4 h-4" /> จัดการเนื้อหา
        </button>
      </nav>

      <div className="bg-blue-900 text-white pt-28 pb-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#grid)"/>
          </svg>
        </div>
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="bg-blue-800 p-3 rounded-2xl mb-6 shadow-lg border border-blue-700">
            <LayoutGrid className="w-12 h-12 text-blue-200" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Akrivis DocsHub</h1>
          <p className="text-lg md:text-xl text-blue-200 max-w-2xl mb-8">
            ศูนย์รวมคู่มือการใช้งานและเอกสารอ้างอิงทั้งหมดของระบบ Akrivis
          </p>
          
          <div className="w-full max-w-xl relative group text-gray-900">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="ค้นหาคู่มือที่ต้องการ..." 
              className="w-full pl-12 pr-4 py-4 rounded-full text-lg shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-400 transition-all border-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-600" /> คลังเอกสาร ({filteredDocs.length})
        </h2>
        
        {filteredDocs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <button 
                key={doc.id}
                onClick={() => onSelectDoc(doc)}
                className="group flex flex-col text-left bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 transform hover:-translate-y-1 hover:border-blue-200"
              >
                <div className={`${doc.color || 'bg-blue-600'} text-white p-4 rounded-xl inline-block mb-4 shadow-sm`}>
                  {getIcon(doc.iconName)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600">{doc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{doc.description}</p>
                <div className="mt-6 flex items-center justify-between text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>เปิดอ่าน</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-600">ไม่พบคู่มือที่คุณค้นหา</h3>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <div className="flex justify-center mb-4">
          <CompanyLogo textClassName="text-gray-300" />
        </div>
        <p>© {new Date().getFullYear()} Yang Yuen Technology Service and Supply Co., Ltd.</p>
        <p className="mt-1">All rights reserved.</p>
      </footer>
    </div>
  );
};

// ==========================================
// Component: Reader View (หน้าอ่านคู่มือ)
// ==========================================
const ReaderView = ({ docData, onBack }) => {
  const [activeSection, setActiveSection] = useState(docData.sections && docData.sections.length > 0 ? docData.sections[0].id : null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!docData.sections || docData.sections.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">ยังไม่มีเนื้อหาในคู่มือนี้</h2>
        <button onClick={onBack} className="bg-blue-600 text-white px-6 py-2 rounded-lg">กลับหน้าหลัก</button>
      </div>
    );
  }

  const currentContent = docData.sections.find(item => item.id === activeSection);

  const handleSelectSection = (id) => {
    setActiveSection(id);
    setIsSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-content { color: black !important; font-size: 12pt; }
          body { background: white; }
          .print-area { padding: 0 !important; margin: 0 !important; width: 100% !important; }
        }
      `}</style>

      {isSidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden no-print" onClick={() => setIsSidebarOpen(false)} />}

      <div className={`fixed inset-y-0 left-0 z-30 w-80 bg-white border-r shadow-lg transform transition-transform duration-300 lg:relative lg:translate-x-0 flex flex-col no-print ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Sidebar Header with Logo */}
        <div className="p-4 border-b border-gray-100 bg-white">
           <CompanyLogo textClassName="text-blue-900" />
        </div>

        <div className="p-3 border-b bg-gray-50">
          <button onClick={onBack} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-700 transition-colors w-full px-3 py-2 rounded-lg hover:bg-white shadow-sm border border-gray-200">
            <ArrowLeft className="w-4 h-4" /> กลับคลังเอกสาร
          </button>
        </div>
        
        <div className={`p-5 border-b flex justify-between items-center ${docData.color || 'bg-blue-600'} text-white`}>
          <div>
            <h1 className="text-lg font-bold tracking-tight line-clamp-2 leading-tight">{docData.title}</h1>
            <p className="text-[10px] opacity-80 mt-1 uppercase tracking-wider font-semibold">Table of Contents</p>
          </div>
          <button className="lg:hidden" onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6 text-white" /></button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {docData.sections.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleSelectSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${activeSection === item.id ? 'bg-blue-50 text-blue-700 font-bold border-l-4 border-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-100 border-l-4 border-transparent'}`}
                >
                  <span className={`${activeSection === item.id ? 'text-blue-600' : 'text-gray-400'}`}><BookOpen className="w-4 h-4"/></span>
                  <span className="text-sm leading-5">{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden bg-white print-area">
        <div className="lg:hidden flex items-center justify-between p-4 border-b bg-white shadow-sm z-10 no-print">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg"><Menu className="w-6 h-6" /></button>
            <h1 className="font-bold text-gray-800 line-clamp-1 text-sm">{docData.title}</h1>
          </div>
        </div>

        <div className="hidden lg:flex justify-end p-4 border-b bg-gray-50 no-print">
           <button onClick={() => window.print()} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 bg-white border px-4 py-2 rounded-lg shadow-sm"><Printer className="w-4 h-4" /> พิมพ์หน้านี้</button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-12 print-area">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 pb-4 border-b-2 border-blue-100 mt-4 leading-tight">
                {currentContent?.title}
              </h1>
            </div>

            <div 
              className="prose prose-blue max-w-none text-base lg:text-lg text-gray-800 print-content space-y-4"
              dangerouslySetInnerHTML={{ __html: currentContent?.content || '' }}
            />

            <div className="mt-20 pt-8 border-t flex justify-between items-center no-print bg-white">
              {(() => {
                const currentIndex = docData.sections.findIndex(item => item.id === activeSection);
                const prevItem = currentIndex > 0 ? docData.sections[currentIndex - 1] : null;
                const nextItem = currentIndex < docData.sections.length - 1 ? docData.sections[currentIndex + 1] : null;

                return (
                  <>
                    <div className="flex-1">
                      {prevItem && (
                        <button onClick={() => handleSelectSection(prevItem.id)} className="text-left text-gray-500 hover:text-blue-700 p-4">
                          <span className="text-xs font-bold uppercase mb-1 block">« บทก่อนหน้า</span>
                          <span className="font-medium text-lg">{prevItem.title}</span>
                        </button>
                      )}
                    </div>
                    <div className="flex-1 text-right">
                      {nextItem ? (
                        <button onClick={() => handleSelectSection(nextItem.id)} className="text-right text-gray-500 hover:text-blue-700 p-4 ml-auto">
                          <span className="text-xs font-bold uppercase mb-1 block">บทถัดไป »</span>
                          <span className="font-medium text-lg">{nextItem.title}</span>
                        </button>
                      ) : (
                        <button onClick={onBack} className="text-right text-gray-500 hover:text-green-700 p-4 ml-auto flex flex-col items-end">
                          <span className="text-xs font-bold uppercase mb-1">จบเนื้อหา</span>
                          <span className="font-medium text-lg flex items-center gap-2 text-green-700">กลับสู่หน้าหลัก <CheckCircle2 className="w-5 h-5" /></span>
                        </button>
                      )}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// Component: Admin Dashboard (ระบบหลังบ้าน)
// ==========================================
const AdminDashboard = ({ docs, onBack }) => {
  const [editingDoc, setEditingDoc] = useState(null);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      await signInAnonymously(auth);
      onBack();
    }
  };

  const handleAddNew = () => {
    setEditingDoc({
      id: `doc-${Date.now()}`,
      title: '',
      description: '',
      iconName: 'BookOpen',
      color: 'bg-blue-600',
      sections: []
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingDoc(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSection = () => {
    setEditingDoc(prev => ({
      ...prev,
      sections: [...prev.sections, { id: `sec-${Date.now()}`, title: '', content: '' }]
    }));
  };

  const handleSectionChange = (index, field, value) => {
    const newSections = [...editingDoc.sections];
    newSections[index][field] = value;
    setEditingDoc(prev => ({ ...prev, sections: newSections }));
  };

  const handleRemoveSection = (index) => {
    const newSections = [...editingDoc.sections];
    newSections.splice(index, 1);
    setEditingDoc(prev => ({ ...prev, sections: newSections }));
  };

  const handleSave = async () => {
    if (!db) return alert("ไม่มีการเชื่อมต่อ Database");
    if (!editingDoc.title) return alert("กรุณากรอกชื่อคู่มือ");
    
    try {
      const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'documents', editingDoc.id);
      await setDoc(docRef, editingDoc);
      alert('บันทึกข้อมูลสำเร็จ!');
      setEditingDoc(null);
    } catch (err) {
      console.error(err);
      alert('เกิดข้อผิดพลาดในการบันทึก: ' + err.message);
    }
  };

  const handleDelete = async (docId) => {
    if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบคู่มือนี้? (ลบแล้วกู้คืนไม่ได้)')) {
      try {
        await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'documents', docId));
      } catch (err) {
        alert('เกิดข้อผิดพลาดในการลบ');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        
        <div className="bg-gray-900 text-white p-6 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-6">
            <CompanyLogo textClassName="text-white hidden md:flex" />
            <div className="h-8 w-px bg-gray-700 hidden md:block"></div>
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors" title="กลับหน้าหลัก">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                <Settings className="w-6 h-6 text-blue-400" /> Database Admin
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {!editingDoc && (
              <button onClick={handleAddNew} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                <Plus className="w-5 h-5" /> สร้างคู่มือใหม่
              </button>
            )}
            <button 
              onClick={handleLogout} 
              className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <LogOut className="w-5 h-5" /> ออกจากระบบ
            </button>
          </div>
        </div>

        <div className="p-6">
          {!editingDoc ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-700">
                    <th className="p-3 border-b rounded-tl-lg">ชื่อคู่มือ (Database Title)</th>
                    <th className="p-3 border-b">คำอธิบาย</th>
                    <th className="p-3 border-b text-center">จำนวนบท</th>
                    <th className="p-3 border-b text-center rounded-tr-lg">จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {docs.map(d => (
                    <tr key={d.id} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="p-3 font-semibold text-gray-800">{d.title}</td>
                      <td className="p-3 text-sm text-gray-600 line-clamp-1 max-w-xs">{d.description}</td>
                      <td className="p-3 text-center text-sm font-medium bg-blue-50 text-blue-800 rounded-lg">{d.sections?.length || 0}</td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => setEditingDoc(d)} className="p-2 text-blue-600 hover:bg-blue-100 rounded transition-colors"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => handleDelete(d.id)} className="p-2 text-red-600 hover:bg-red-100 rounded transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {docs.length === 0 && (
                    <tr><td colSpan="4" className="text-center py-8 text-gray-500">ไม่มีข้อมูลใน Database</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
                <h2 className="font-bold text-blue-900 mb-2">ข้อมูลหลักของคู่มือ</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อคู่มือ</label>
                    <input type="text" name="title" value={editingDoc.title} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ไอคอน (Warehouse, BookOpen, Settings)</label>
                    <input type="text" name="iconName" value={editingDoc.iconName} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">คำอธิบาย</label>
                    <input type="text" name="description" value={editingDoc.description} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded-lg" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-800">เนื้อหา (Sections)</h2>
                <button onClick={handleAddSection} className="flex items-center gap-1 text-sm bg-green-100 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-200 font-medium">
                  <Plus className="w-4 h-4" /> เพิ่มบทความ
                </button>
              </div>

              <div className="space-y-6">
                {editingDoc.sections.map((sec, index) => (
                  <div key={sec.id} className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm relative">
                    <button onClick={() => handleRemoveSection(index)} className="absolute top-4 right-4 text-red-500 hover:bg-red-100 p-1.5 rounded-md transition-colors"><Trash2 className="w-4 h-4" /></button>
                    
                    <div className="mb-4 pr-10">
                      <label className="block text-sm font-bold text-gray-700 mb-1">ชื่อบท / หัวข้อ</label>
                      <input type="text" value={sec.title} onChange={(e) => handleSectionChange(index, 'title', e.target.value)} className="w-full p-2 border border-gray-300 rounded-lg" />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1 flex justify-between">
                        <span>เนื้อหา (รองรับ HTML Tags เช่น &lt;h3&gt;, &lt;strong&gt;, &lt;p&gt;, &lt;br/&gt;)</span>
                      </label>
                      <textarea 
                        value={sec.content} 
                        onChange={(e) => handleSectionChange(index, 'content', e.target.value)} 
                        className="w-full p-3 border border-gray-300 rounded-lg h-48 font-mono text-sm bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500"
                        placeholder="<p>พิมพ์เนื้อหาคู่มือที่นี่...</p>"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t mt-8">
                <button onClick={() => setEditingDoc(null)} className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 text-gray-700 font-medium transition-colors">
                  <X className="w-5 h-5" /> ยกเลิก
                </button>
                <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm transition-colors">
                  <Save className="w-5 h-5" /> บันทึกลง Cloud Database
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// Main App Component
// ==========================================
export default function App() {
  const [currentView, setCurrentView] = useState('HOME'); // 'HOME', 'READER', 'ADMIN_LOGIN', 'ADMIN'
  const [selectedDoc, setSelectedDoc] = useState(null); 
  const [docsList, setDocsList] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ระบบ Authentication
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth); // ผู้ใช้ทั่วไป ให้สิทธิ์อ่าน (Anonymous)
        }
      } catch (error) {
        console.error("Auth error:", error);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      if (!usr) setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // ระบบ Real-time Database
  useEffect(() => {
    if (!user || !db) return;

    const colRef = collection(db, 'artifacts', appId, 'public', 'data', 'documents');
    
    const unsubscribe = onSnapshot(colRef, async (snapshot) => {
      const docs = snapshot.docs.map(d => ({ ...d.data(), _id: d.id }));
      
      if (docs.length === 0) {
        try {
          await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'documents', seedDocument.id), seedDocument);
        } catch(e) { console.error("Error seeding:", e) }
      } else {
        setDocsList(docs);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firestore error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleSelectDoc = (docData) => {
    setSelectedDoc(docData);
    setCurrentView('READER');
    window.scrollTo(0, 0);
  };

  const handleOpenAdmin = () => {
    if (user && user.email) {
      setCurrentView('ADMIN');
    } else {
      setCurrentView('ADMIN_LOGIN');
    }
  };

  if (loading) {
    return <div className="flex h-screen items-center justify-center bg-gray-50"><div className="text-xl font-bold text-blue-900 animate-pulse flex items-center gap-3"><BookOpen className="w-6 h-6 animate-spin"/> กำลังเชื่อมต่อ Database...</div></div>;
  }

  if (!db) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-4 text-red-600 bg-red-50 p-8 text-center">
        <ShieldAlert className="w-12 h-12" />
        <h2 className="text-2xl font-bold">ไม่พบการเชื่อมต่อ Cloud Database</h2>
        <p>ระบบจำเป็นต้องใช้ Firebase Firestore ในการทำงาน</p>
      </div>
    );
  }

  return (
    <>
      {currentView === 'ADMIN_LOGIN' && (
        <AdminLogin onBack={() => setCurrentView('HOME')} onSuccess={() => setCurrentView('ADMIN')} />
      )}

      {currentView === 'ADMIN' && (
        <AdminDashboard docs={docsList} onBack={() => setCurrentView('HOME')} />
      )}
      
      {currentView === 'READER' && (
        <ReaderView docData={selectedDoc} onBack={() => setCurrentView('HOME')} />
      )}
      
      {currentView === 'HOME' && (
        <HomeView docs={docsList} onSelectDoc={handleSelectDoc} onOpenAdmin={handleOpenAdmin} />
      )}
    </>
  );
}