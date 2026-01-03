const express = require("express");
const router = express.Router();
const controller = require("../controllers/assignment.controller");
const checkRole = require("../middlewares/checkRole");
const authMiddleware = require("../middlewares/auth.middleware");

router.use(authMiddleware);
router.get("/lesson/:lessonId", checkRole(1, 2, 3), controller.getAssignmentsByLesson);
router.get(
  "/assignment/:assignmentId",
  checkRole(1, 2, 3),
  controller.getSubmissionsByAssignment
);
router.get("/:id", checkRole(1, 2, 3), controller.getAssignmentById);
router.post("/", checkRole(1, 3), controller.createAssignment);
router.put("/:id", checkRole(1, 3), controller.updateAssignment);
router.delete("/:id", checkRole(1, 3), controller.deleteAssignment);
module.exports = router;
