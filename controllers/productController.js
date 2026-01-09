const Product=require("../models/productModel");
const mongoose=require("mongoose");

//business logic
//controller to get all products
const getProducts=async(req,res)=>{
    try{
        const allProducts=await Product.find();
        if(!allProducts || allProducts.length===0){
            res.json({
                message:"No products found"
            });
        }
        //if we have products >=1
        res.status(200).json({
            success:true,
            products:allProducts
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Server Error"
        });
    }
}

//creating product controller
const createProduct=async(req,res)=>{
    try{
        const {name,price,description,category}=req.body;
        const newProduct=new Product({
            name,
            price,
            description,
            category
        }); 
        await newProduct.save();
        res.status(201).json({
            success:true,
            message:"Product created successfully",
            product:newProduct
        });
    }
    catch(error){  //if there is an error in the server side =====> we will catch it here and send a response to the client side with status 500 (server error) and also sending a message "Server Error"
        res.status(500).json({
            success:false,
            message:"Server Error"
        });
    }
}

//updating product controller
const updateProduct=async(req,res)=>{
    try{
        const productId=req.params.id;
        const {name,price,description,category}=req.body;
        const updatedProduct=await Product.findByIdAndUpdate(
            productId,
            {
                name,
                price,
                description,
                category
            },
            {new:true} //to return the updated product
        );
        if(!updatedProduct){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"Product updated successfully",
            product:updatedProduct
        });
    }
    catch(error){
        res.status(500).json({
            success:false,  
            message:"Server Error"
        });
    }
}

//deleting product controller

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if ID is valid
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product: deletedProduct
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


module.exports={getProducts,createProduct,updateProduct,deleteProduct};