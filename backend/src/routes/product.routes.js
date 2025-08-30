const express = require("express");
const multer = require("multer");
const productController = require("../controllers/product.controller");
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });
const authmiddleware = require("../middlewares/auth.middleware");

// POST /api/products/  --> prefix use?
router.post(
  "/",
  authmiddleware.authSeller,
  upload.array("images", 5),
  productController.createProduct
);

// GET /api/products/seller
router.get(
  "/seller",
  authmiddleware.authSeller,
  productController.getSellerProducts
);

module.exports = router;
