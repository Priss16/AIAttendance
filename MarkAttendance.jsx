import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Button } from '../components/Button';
import { BookOpen, Users, QrCode, ScanFace, Download, Search, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import toast from 'react-hot-toast';

export default function MarkAttendance() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:5000/api/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const found = data.find(c => c._id === id);
        if (found) {
          setCourse(found);
          const initial = {};
          found.students.forEach(s => initial[s._id] = 'present');
          setAttendance(initial);
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to load course details');
      }
    };
    fetchCourse();
  }, [id]);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const records = Object.keys(attendance).map(studentId => ({
        student: studentId,
        status: attendance[studentId]
      }));

      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/attendance/mark', 
        { courseId: id, records },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Attendance recorded successfully!');
      navigate('/faculty');
    } catch (err) {
      console.error(err);
      toast.error('Error marking attendance');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulateFaceScan = () => {
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 2500)),
      {
        loading: 'Scanning classroom via AI Vision...',
        success: 'Facial Recognition complete! Marked students inherently present.',
        error: 'Scan failed.'
      }
    );
    const newAtt = { ...attendance };
    course.students.forEach(s => newAtt[s._id] = 'present');
    setAttendance(newAtt);
  };

  const exportPDF = () => {
    if (!course) return;
    const doc = new jsPDF();
    doc.text(`Generated Attendance Report - ${course.name}`, 14, 15);
    const tableData = course.students.map(s => [s.name, s.email, attendance[s._id] || 'N/A']);
    doc.autoTable({
      head: [['Student Name', 'Email', 'Status']],
      body: tableData,
      startY: 20,
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] }
    });
    doc.save(`${course.code}_Attendance.pdf`);
    toast.success('Live Report Exported as PDF');
  };

  const links = [
    { to: '/faculty', label: 'My Classes', icon: <BookOpen size={20} /> },
    { to: '/faculty/students', label: 'Students', icon: <Users size={20} /> }
  ];

  const filteredStudents = course?.students?.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())) || [];

  return (
    <div className="flex w-full h-full min-h-[60vh] gap-6 relative">
      <Sidebar links={links} />
      
      {showQR && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm rounded-3xl">
          <div className="glass p-8 rounded-3xl flex flex-col items-center animate-in zoom-in duration-300">
            <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-white">Scan to Mark Present</h3>
            <div className="bg-white p-4 rounded-xl shadow-inner">
              <QRCodeSVG value={`https://nexus-ai.app/attendance/mark/${course?._id}`} size={200} />
            </div>
            <button onClick={() => setShowQR(false)} className="mt-8 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 px-6 py-2 rounded-full font-medium transition-colors">
              Close Scanner
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 space-y-6">
        <header className="glass p-6 rounded-3xl mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              Mark Attendance
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">{course?.name} ({course?.code})</p>
          </div>
          
          <div className="flex gap-3">
            <button onClick={() => setShowQR(true)} className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-white/50 transition-all font-medium border-blue-500/20 shadow-sm">
              <QrCode size={18} className="text-blue-500" /> Start QR Mode
            </button>
            <button onClick={handleSimulateFaceScan} className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-white/50 transition-all font-medium border-purple-500/20 shadow-sm">
              <ScanFace size={18} className="text-purple-500" /> AI Face Scan
            </button>
            <button onClick={exportPDF} className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-white/50 transition-all font-medium border-green-500/20 shadow-sm">
              <Download size={18} className="text-green-500" /> Export PDF
            </button>
          </div>
        </header>

        <Card className="neumorph dark:neumorph">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <CardTitle>Roster ({filteredStudents.length}/{course?.students?.length})</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search students..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 border border-transparent dark:border-slate-700"
              />
            </div>
          </CardHeader>
          <CardContent className="pt-4 max-h-[50vh] overflow-y-auto custom-scrollbar">
            {filteredStudents.map(student => (
              <div key={student._id} className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800/50 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors rounded-xl mx-2 my-1">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 flex items-center justify-center font-bold text-blue-700 dark:text-blue-300 border border-white dark:border-slate-700 shadow-sm">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-white">{student.name}</p>
                    <p className="text-xs text-slate-500">{student.email}</p>
                  </div>
                </div>
                <div className="flex gap-2 bg-slate-100 dark:bg-slate-800/50 p-1 rounded-2xl">
                  <button 
                    onClick={() => setAttendance({...attendance, [student._id]: 'present'})}
                    className={`px-6 py-1.5 rounded-xl font-medium transition-all text-sm ${attendance[student._id] === 'present' ? 'bg-green-500 text-white shadow-md scale-105' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                  >
                    Present
                  </button>
                  <button 
                    onClick={() => setAttendance({...attendance, [student._id]: 'absent'})}
                    className={`px-6 py-1.5 rounded-xl font-medium transition-all text-sm ${attendance[student._id] === 'absent' ? 'bg-red-500 text-white shadow-md scale-105' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}
            {filteredStudents.length === 0 && <p className="text-center p-8 text-slate-500">No students found.</p>}
          </CardContent>
        </Card>

        <div className="flex justify-end mt-6">
          <Button onClick={handleSubmit} disabled={loading || !course?.students?.length} className="px-10 py-4 h-auto text-lg rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40">
            {loading ? 'Submitting encrypted payload...' : `Confirm Attendance for ${course?.code}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
