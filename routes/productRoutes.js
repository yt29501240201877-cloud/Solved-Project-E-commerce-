const express = require("express");
const router = express.Router();

// Bug: divide controller's function 
// fix: combine them in one const
const {createProduct, getAllProducts } = require("../controllers/productController");

// Bug: create function with get route
// fix: change it to post
router.post("/products", createProduct);
router.get("/products/all", getAllProducts);

module.exports = router;
