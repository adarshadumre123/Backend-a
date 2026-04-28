import Product from '../models/productModels.js'

export const createProduct = async (req, res) => {
  try {
    let { title, description, price, category, image, stock } = req.body;

    if (!title || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "title and price are required",
      });
    }

    price = Number(price);
    stock = stock !== undefined ? Number(stock) : 0;

    if (isNaN(price) || price < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid price",
      });
    }

    if (isNaN(stock) || stock < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid stock",
      });
    }

    const product = await Product.create({
      title: title.trim(),
      description,
      price,
      category,
      image,
      stock,
      user: req.user._id   
    });

    res.status(201).json({
      success: true,
      product,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getAllProducts=async(req,res)=>{
    try {
    const products = await Product.find().sort({ createdAt: -1 });
          res.status(200).json({
            success: true,
            count: products.length,
            products
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'server error',
            error:error.message
        })
    }
}

export const updateProduct=async(req,res)=>{
    try {
        const {id}=req.params;
        const{title,price}=req.body;
        if(!title || !price){
            return res.status(500).json({
                success:false,
                message:'enter title and price fields'
            })
        }
        const products = await Product.findById(id)
        if(!products){
            return res.status(404).json({
                success:false,
                message:`no product is found by this ${id}`
            })
        }
        if(products.user.toString()!=req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:'you can update only your product'
            });
        }
        const updateProduct = await Product.findByIdAndUpdate(
            id,
            req.body,
            {
                new:true,runValidators:true
            }
        )
        res.status(200).json({
            success:true,
            data:updateProduct
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'server error',
            error:error.message
        })
    }
}

export const deleteProduct=async(req,res)=>{
   try {
     const{title,description,price,category,image,stock}=req.body
     const {id}= req.params
     const product = await Product.findById(id)
     if(!product){
         return res.status(401).json({
             success:false,
             message:'no product is find by this id'
         })
     }
     if(product.user.toString()!=req.user._id.toString()){
         res.status(401).json({
             success:false,
             message:'you are not authorized to delete this product'
         })
     }
     const deleteProd = await Product.findByIdAndDelete(
         id,
         req.body,
         {new:true,runValidators:trusted}
     )
     res.status(200).json({
         success:true,
         data:deleteProd
     })
   } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
   }
}