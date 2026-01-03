const express = require("express");
const router = express.Router();
const controller = require("../controllers/lesson.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/checkRole");
const upload = require("../middlewares/upload.middleware");

router.use(authMiddleware);
router.get("/", checkRole(1, 3), controller.getAllLessons);  
router.get("/student", checkRole(2), controller.getLessonsByStudent);
router.get("/:id", controller.getLessonById);
router.post("/", checkRole(1, 3), upload.single("file"), controller.createLesson);
router.put("/:id", checkRole(1, 3), upload.single("file"), controller.updateLesson);
router.delete("/:id", checkRole(1, 3), controller.deleteLesson);

module.exports = router;
