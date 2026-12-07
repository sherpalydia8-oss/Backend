
import express from 'express';
import mongoose from 'mongoose';
import Blog from './model/Blog.js';
import dotenv from "dotenv";
import Category from './model/Category.js';
import cors from "cors";
import Expense from "./model/Expenses.js";
import { createExpenses, getAllExpenses } from "./controllers/expensesControllers.js";
import expensesRoutes from "./routes/expensesRoutes.js"
import authRoutes from "./routes/authRoutes.js"


const app = express()
app.use(cors());
app.use(express.json());

app.use("/expense",expensesRoutes);
app.use("/auth",authRoutes);

dotenv.config()
const dburl = process.env.DB_URL


const connectDB = async()=>{
  try{
    console.log("connectiong to database....")
    const res = await mongoose.connect('mongodb+srv://sherpalydia8_db_user:B46iCIeSIsdd0SRX@backend.tpyp3wa.mongodb.net/');
    console.log('database connected succesfully')
  }catch(err){
    console.log("database connection failed",err)
  }
}
connectDB()


const products = [
  {
    id: 1,
    name: "Laptop",
    price: 850,
    category: "Electronics",
    inStock: true
  },
  {
    id: 2,
    name: "Smartphone",
    price: 600,
    category: "Electronics",
    inStock: true
  },
  {
    id: 3,
    name: "Headphones",
    price: 120,
    category: "Accessories",
    inStock: false
  },
  {
    id: 4,
    name: "Keyboard",
    price: 75,
    category: "Accessories",
    inStock: true
  },
  {
    id: 5,
    name: "Smartwatch",
    price: 200,
    category: "Wearables",
    inStock: true
  }
];

//Create Category
app.post("/category/create",async(req,res)=>{
  const newCategory = await Category.create(req.body);
  res.json({
    message:"Category created succesfully",
    data:newCategory
  });
});

// Get All Categories (C)
app.get("/category/getAll", async (req, res) => {
    const categories = await Category.find().populate('category');
    res.json({
        message: "Categories retrieved successfully",
        data: categories
    });
});

//Get category By ID (R)
app.get("/category/:id", async (req, res) => {
    const category = await Category.findById(req.params.id);

    res.json({
        message: "Category retrieved successfully",
        data: category
    });
});

//Updated Category (U)
app.put("/category/update/:id", async (req, res) => {
    const updatedCategory = await Category.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json({
        message: "Category updated successfully",
        data: updatedCategory
    });
});

//Delete Category (D)
app.delete("/category/delete/:id", async (req, res) => {
    const deletedCategory = await Category.findByIdAndDelete(
        req.params.id
    );
    res.json({
        message: "Category deleted successfully",
        data: deletedCategory
    });
});

//Create blog
app.post("/blog/create",async(req,res)=>{
   const abc= await Blog.create(req.body)
   console.log(abc)
   res.json({
    message:"Blog created successfully",
    data:abc
   });
});

app.get("/blog/getAll", async (req, res) => {
    const blogs = await blog.find().populate('category');
    res.json({
        message: "blogs retrieved successfully",
        data: blogs
    });
});



//GetAll blog 
app.get("/blog/:id", async (req, res) => {
    const blog = await Blog.findById(req.params.id);
    res.json({
        message: "Blog retrieved successfully",
        data: blog
    });
});


// POST route
app.post('/', (req, res) => {
  res.send('Hello World')
})

// GET all products or filter by category
app.get("/product", (req, res) => {
  console.log("Console in backend terminal")
  console.log(req.query)

  if (req.query.category) {
    const filteredProduct = products.filter(
      (item) =>
        item.category.toLowerCase() ===
        req.query.category.toLowerCase()
    )

    return res.json(filteredProduct)
  }

  res.json({
    status: "ok",
    message: "Product data retrieved successfully",
    products: products
  })
})

// GET product by ID
app.get("/product/:id", (req, res) => {
  console.log(req.params.id)

  const filteredProduct = products.filter(
    (item) => item.id === Number(req.params.id)
  )

  res.json(filteredProduct)
})

// GET JSON data
app.get("/json", (req, res) => {
  const user = {
    name: "riwaj",
    address: "lagankhel"
  }

  res.json(products)
})

// POST create data
app.post("/create", (req, res) => {
  console.log(req.body)

  res.json({
    message: "data created successfully",
    data: req.body
  })
})

// Start server
app.listen(8000, () => {
  console.log('Server is running on http://localhost:8000')
})
