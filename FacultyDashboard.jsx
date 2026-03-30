import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Card, CardTitle } from '../components/Card';
import { Users, BookOpen } from 'lucide-react';

export default function FacultyDashboard() {
  const [courses, setCourses] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:5000/api/courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCourses(data);
      } catch (err) {
        console.error('Failed to fetch courses', err);
      }
    };
    fetchCourses();
  }, []);

  const links = [
    { to: '/faculty', label: 'My Classes', icon: <BookOpen size={20} />, end: true },
    { to: '/faculty/students', label: 'Students', icon: <Users size={20} /> }
  ];

  return (
    <div className="flex w-full h-full min-h-[60vh] gap-6">
      <Sidebar links={links} />
      <div className="flex-1 space-y-6">
        <header className="glass p-6 rounded-3xl mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Faculty Portal</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Hello, Prof. {user?.name}</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <Card key={course._id} className="hover:-translate-y-2 transition-transform cursor-pointer">
              <CardTitle className="mb-2 text-xl text-slate-800 dark:text-white">{course.name}</CardTitle>
              <p className="text-slate-500 dark:text-slate-400 mb-6">{course.code}</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-sm font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 px-3 py-1 rounded-full">{course.students?.length || 0} Students</span>
                <button onClick={() => navigate(`/faculty/mark/${course._id}`)} className="text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700">Mark &rarr;</button>
              </div>
            </Card>
          ))}
          {courses.length === 0 && <p className="text-slate-500 dark:text-slate-400 col-span-full">No courses assigned to you currently.</p>}
        </div>
      </div>
    </div>
  );
}
