import mongoose, { Schema, Document } from 'mongoose';

export interface IPost extends Document {
  name: string;
  description: string;
  images: string[];
  category: string;
  subcategory: string;
  location: {
    address: string;
  };
  seller_info: {
    name: string;
    phone: string;
    email: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const PostSchema = new Schema<IPost>(
  {
    name: String,
    description: String,
    images: [String],
    category: String,
    subcategory: String,
    location: {
      address: String,
    },
    seller_info: {
      name: String,
      phone: String,
      email: String,
    },
  },
  { timestamps: true }
);

const Post =
  mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema);

export default Post;
