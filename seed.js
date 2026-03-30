const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Course = require('./models/Course');
const Attendance = require('./models/Attendance');

const seedDatabase = async () => {
  try {
    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) return; // Don't re-seed if already populated

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const admin = await User.create({ name: 'System Admin', email: 'admin@demo.com', password, role: 'admin' });

    const faculty1 = await User.create({ name: 'Alan Turing', email: 'alan@demo.com', password, role: 'faculty', department: 'Computer Science' });
    const faculty2 = await User.create({ name: 'Marie Curie', email: 'marie@demo.com', password, role: 'faculty', department: 'Physics' });

    const student1 = await User.create({ name: 'John Doe', email: 'john@demo.com', password, role: 'student', department: 'Computer Science' });
    const student2 = await User.create({ name: 'Jane Smith', email: 'jane@demo.com', password, role: 'student', department: 'Computer Science' });

    const course1 = await Course.create({
      name: 'Data Structures and Algorithms',
      code: 'CS201',
      faculty: faculty1._id,
      students: [student1._id, student2._id]
    });

    const course2 = await Course.create({
      name: 'Quantum Mechanics',
      code: 'PHY301',
      faculty: faculty2._id,
      students: [student1._id]
    });

    student1.enrolledCourses.push(course1._id, course2._id);
    await student1.save();

    student2.enrolledCourses.push(course1._id);
    await student2.save();

    const dates = [
      new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    ];

    await Attendance.insertMany([
      { student: student1._id, course: course1._id, date: dates[0], status: 'present', markedBy: faculty1._id },
      { student: student1._id, course: course1._id, date: dates[1], status: 'absent', markedBy: faculty1._id },
      { student: student1._id, course: course1._id, date: dates[2], status: 'absent', markedBy: faculty1._id },
      { student: student1._id, course: course1._id, date: dates[3], status: 'absent', markedBy: faculty1._id },
      
      { student: student2._id, course: course1._id, date: dates[0], status: 'present', markedBy: faculty1._id },
      { student: student2._id, course: course1._id, date: dates[1], status: 'present', markedBy: faculty1._id },
      { student: student2._id, course: course1._id, date: dates[2], status: 'present', markedBy: faculty1._id },
      { student: student2._id, course: course1._id, date: dates[3], status: 'present', markedBy: faculty1._id }
    ]);

    console.log('Database seeded successfully via MemoryServer!');
  } catch (err) {
    console.error('Seeding error:', err);
  }
};

module.exports = seedDatabase;
