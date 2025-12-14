const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const c = require("../controllers/sweetController");

router.post("/", auth, admin, c.addSweet);
router.get("/", auth, c.getSweets);
router.get("/search", auth, c.searchSweets);
router.put("/:id", auth, admin, c.updateSweet);
router.delete("/:id", auth, admin, c.deleteSweet);
router.post("/:id/purchase", auth, c.purchase);
router.post("/:id/restock", auth, admin, c.restock);

module.exports = router;
