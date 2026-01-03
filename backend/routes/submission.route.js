const express = require("express");
const router = express.Router();
const controller = require("../controllers/submission.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/checkRole");

router.use(authMiddleware);
router.get("/assignment/:assignmentId", checkRole(1, 3), controller.getSubmissionsByAssignment);
router.get("/my", checkRole(2), controller.getMySubmissions);
router.get("/:id", checkRole(1, 2, 3), controller.getSubmissionById);
router.post("/", checkRole(1, 2), controller.createSubmission);
router.put("/:id", checkRole(1, 2), controller.updateSubmission);
router.delete("/:id", checkRole(1, 2), controller.deleteSubmission);
router.put("/:id/grade", checkRole(1, 3), controller.gradeSubmission);

module.exports = router;
