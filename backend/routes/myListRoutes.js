const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const {
  addToMyList,
  getMyList,
  removeFromMyList,
} = require("../controllers/myListController");

router.post("/add", authMiddleware, addToMyList);
router.get("/", authMiddleware, getMyList);
router.delete("/:movieId", authMiddleware, removeFromMyList);

module.exports = router;
