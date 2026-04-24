import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productName:{ type: String },
    productDescription:{ type: String },
    productPrice:{ type: Number },
    productImage:{ type: String },
    stock: { type: Number, default: 0 },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
    vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
})

export default mongoose.model('Product', productSchema)