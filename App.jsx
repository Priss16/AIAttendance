import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';

import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MarkAttendance from './pages/MarkAttendance';
import ProfileSettings from './pages/ProfileSettings';
import { ChatbotWidget } from './components/ChatbotWidget';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <Toaster position="top-right" toastOptions={{ duration: 4000, style: { background: darkMode ? '#1e293b' : '#fff', color: darkMode ? '#fff' : '#0f172a' } }} />
      <ChatbotWidget />
      <div className="min-h-screen relative overflow-hidden flex flex-col items-center p-4 md:p-8">
        {/* Abstract Backgrounds */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-400/20 dark:bg-purple-600/20 rounded-full blur-[100px]" />
        </div>
        
        <header className="w-full max-w-6xl flex justify-between items-center mb-8 glass px-6 py-4 rounded-full z-10 transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">N</div>
            <h1 className="text-xl font-extrabold tracking-tight text-gradient">NexusAI</h1>
          </div>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm hidden sm:block">Enterprise Attendance Intelligence</p>
        </header>

        <main className="w-full max-w-6xl flex-1 z-10">
          <div className="glass rounded-[2.5rem] p-4 sm:p-8 shadow-2xl shadow-blue-900/5 dark:shadow-none min-h-[60vh] border border-white/40 dark:border-slate-700/50 relative overflow-hidden">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/student/profile" element={<ProfileSettings />} />
              <Route path="/faculty" element={<FacultyDashboard />} />
              <Route path="/faculty/profile" element={<ProfileSettings />} />
              <Route path="/faculty/mark/:id" element={<MarkAttendance />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/profile" element={<ProfileSettings />} />
            </Routes>
          </div>
        </main>
        
        <footer className="mt-8 text-slate-400 dark:text-slate-600 text-sm z-10 text-center font-medium">
          &copy; 2024 NexusAI Attendance Systems • V3 SaaS Edition
        </footer>
      </div>
    </Router>
  );
}

export default App;
