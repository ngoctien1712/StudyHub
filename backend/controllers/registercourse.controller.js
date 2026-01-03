const RegisterCourse = require('../models/registercourse.model');

exports.createRegisterCoursesForAll = async (req, res) => {
  try {
    const { begin_register, end_register, year, semester } = req.body;

    if (!begin_register || !end_register || !year || !semester) {
      return res.status(400).json({ error: "Thiếu thông tin bắt buộc." });
    }

    const result = await RegisterCourse.createAll(begin_register, end_register, year, semester);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMyRegisterCourses = async (req, res) => {
  try {
    const data = await RegisterCourse.getRegisterCourseByUser(req.user.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllRegisterCourses = async (req, res) => {
  try {
    const data = await RegisterCourse.getAllRegisterCourses();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateRegisterTime = async (req, res) => {
  try {
    console.log("=== DỮ LIỆU NHẬN TỪ FE ===");
    console.log(req.body);

    const { begin, end, newBegin, newEnd } = req.body;

    if (!begin || !end || !newBegin || !newEnd) {
      return res.status(400).json({ error: "Vui lòng cung cấp đầy đủ thời gian cũ và mới." });
    }

    const result = await RegisterCourse.updateRegisterTimeForAll(begin, end, newBegin, newEnd);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


exports.getRegisterCourseDetail = async (req, res) => {
  try {
    const registerId = parseInt(req.params.id);
    if (isNaN(registerId)) {
      return res.status(400).json({ error: "register_id không hợp lệ" });
    }

    const data = await RegisterCourse.getRegisterCourseById(
      registerId,
      req.user.id,
      req.user.role
    );

    if (!data) {
      return res.status(404).json({ error: "Không tìm thấy bản ghi" });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

