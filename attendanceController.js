const Attendance = require('../models/Attendance');
const Course = require('../models/Course');
const User = require('../models/User');

const markAttendance = async (req, res) => {
  const { courseId, records, date } = req.body; 
  // records: [{ student: id, status: 'present'|'absent'|'late' }]
  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    if (req.user.role !== 'admin' && course.faculty.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized for this course' });
    }

    const attendanceDate = date || Date.now();
    
    const insertData = records.map(r => ({
      student: r.student,
      course: courseId,
      date: attendanceDate,
      status: r.status,
      markedBy: req.user.id
    }));

    await Attendance.insertMany(insertData);
    
    // Check for absences to trigger smart AI notification (simulated email logic)
    records.forEach(r => {
      if(r.status === 'absent') {
        console.log(`[AI Alert] Student ${r.student} marked absent. Triggering risk analysis algorithm and sending warning email...`);
      }
    });
    
    res.status(201).json({ message: 'Attendance marked successfully' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

const getAttendanceStats = async (req, res) => {
  try {
    const { courseId } = req.query;
    let query = { student: req.user.id };
    
    if (req.user.role === 'faculty' || req.user.role === 'admin') {
      if (!courseId) return res.status(400).json({ message: 'courseId required for this role' });
      query = { course: courseId };
    } else if (courseId) {
       query.course = courseId;
    }

    const records = await Attendance.find(query).sort({ date: 1 }).populate('course', 'name code');
    
    const total = records.length;
    const present = records.filter(r => r.status === 'present').length;
    const late = records.filter(r => r.status === 'late').length;
    const absent = records.filter(r => r.status === 'absent').length;
    
    const percentage = total === 0 ? 0 : ((present + (late * 0.5)) / total) * 100;

    // AI logic: Basic heuristic prediction based on trend
    // If the last 3 classes were absent, risk is significantly higher
    const recentRecords = records.slice(-3);
    const recentAbsences = recentRecords.filter(r => r.status === 'absent').length;
    
    let riskPred = 'Low';
    if (percentage < 70) {
      riskPred = 'Critical';
    } else if (percentage < 75 || recentAbsences >= 2) {
      riskPred = 'High';
    } else if (percentage < 85) {
      riskPred = 'Medium';
    }

    res.json({
      total,
      present,
      absent,
      late,
      percentage: parseFloat(percentage.toFixed(2)),
      riskLevel: riskPred,
      records
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { markAttendance, getAttendanceStats };
