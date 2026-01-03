const express = require("express");
const router = express.Router();
const controller = require("../controllers/course.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/checkRole");

router.use(authMiddleware);

router.post("/", checkRole(1), controller.create);                        
router.put("/:id", checkRole(1), controller.update);                    
router.delete("/:id", checkRole(1), controller.delete);                  
router.get("/admin/all", checkRole(1), controller.findAll);             
router.get("/admin/:id", checkRole(1), controller.findById);            
router.get("/student/all-courses", checkRole(2), controller.getAllCoursesForCart);  
router.get("/student/all", checkRole(2), controller.findAll);          
router.get("/student/courses", checkRole(2), controller.getCoursesForStudent);
router.get("/student/:id", checkRole(2), controller.findById);         
router.get("/teacher/my-courses", checkRole(3), controller.getMyAssignedCourses); 
router.get("/teacher/course/:id", checkRole(3), controller.findById);            

module.exports = router;
