const Course = require('../models/Course');

const getCourses = async (req, res) => {
  try {
    let courses;
    if (req.user.role === 'admin') {
      courses = await Course.find().populate('faculty', 'name email').populate('students', 'name email');
    } else if (req.user.role === 'faculty') {
      courses = await Course.find({ faculty: req.user.id }).populate('students', 'name email');
    } else {
      courses = await Course.find({ students: req.user.id }).populate('faculty', 'name');
    }
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createCourse = async (req, res) => {
  const { name, code, faculty, students } = req.body;
  try {
    const course = await Course.create({ name, code, faculty, students });
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getCourses, createCourse };
