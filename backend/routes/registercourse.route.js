const express = require("express");
const router = express.Router();
const controller = require("../controllers/registercourse.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/checkRole");

router.post("/", authMiddleware, checkRole(1), controller.createRegisterCoursesForAll);
router.get("/", authMiddleware, checkRole(1), controller.getAllRegisterCourses);
router.put("/update-time", authMiddleware, checkRole(1), controller.updateRegisterTime);
router.get("/me", authMiddleware, checkRole(1,2), controller.getMyRegisterCourses);
router.get("/:id", authMiddleware, checkRole(1, 2), controller.getRegisterCourseDetail);

module.exports = router;
