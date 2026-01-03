const express = require("express");
const router = express.Router();
const controller = require("../controllers/courseschedule.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/checkRole");

router.use(authMiddleware);

router.put("/:id", checkRole(1), controller.update);          
router.delete("/:id", checkRole(1), controller.remove);      
router.get("/", checkRole(1), controller.getAll);  
router.get("/:id", checkRole(1), controller.getById);  
router.get("/teacher/my-schedules", checkRole(3), controller.getByTeacher); 
router.get("/courseschedules/student", checkRole(2), controller.getByStudent);     
router.get('/student/:studentId/course/:courseId', checkRole(2), controller.getByStudentOneCourse);

module.exports = router;
