import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'პროდუქტის სახელი აუცილებელია'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'პროდუქტის ფასი აუცილებელია'],
      min: [0, 'ფასი არ შეიძლება იყოს უარყოფითი'],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

export default Product;
