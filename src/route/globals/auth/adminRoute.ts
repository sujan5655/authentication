import express, { Router } from "express";
import adminController, { verifyAdmin } from "../../../controller/admin.controller";

const router: Router = express.Router();

// All admin routes require authentication
router.use(verifyAdmin);

router.route("/activities").get(adminController.getActivities);
router.route("/stats").get(adminController.getActivityStats);
router.route("/users").get(adminController.getUsers);

export default router;

