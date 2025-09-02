'use server';

import connectDB from '../../config/database';
import Post from '../../models/post';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import cloudinary from '@/config/cloudinary';

export async function addPost(formData: FormData) {
  try {
    await connectDB();

    const locationRaw = formData.get('locationData') as string;
    const location = locationRaw ? JSON.parse(locationRaw) : {};

    const sellerInfo = {
      name: (formData.get('seller_info.name') as string)?.trim(),
      email: (formData.get('seller_info.email') as string)?.trim(),
      phone: (formData.get('seller_info.phone') as string)?.trim(),
    };

    const imageFiles = formData.getAll('images') as File[];
    const imageUrls: string[] = [];

    for (const file of imageFiles) {
      if (!file || !file.type.startsWith('image/')) continue;

      const buffer = await file.arrayBuffer();
      const base64 = Buffer.from(new Uint8Array(buffer)).toString('base64');

      try {
        const result = await cloudinary.uploader.upload(
          `data:${file.type};base64,${base64}`,
          { folder: 'posts' }
        );
        imageUrls.push(result.secure_url);
      } catch (uploadErr) {
        console.error('❌ Cloudinary upload failed:', uploadErr);
      }
    }

    const postData = {
      category: (formData.get('category') as string)?.trim(),
      subcategory: (formData.get('subcategory') as string)?.trim(),
      name: (formData.get('name') as string)?.trim(),
      description: (formData.get('description') as string)?.trim(),
      location,
      seller_info: sellerInfo,
      images: imageUrls,
    };

    if (!postData.name || !postData.category || !postData.subcategory) {
      console.error('❌ Missing required fields:', postData);
      throw new Error('Missing required post data');
    }

    const newPost = new Post(postData);
    await newPost.save();

    revalidatePath('/', 'layout');
    redirect(`/post-details/${newPost._id}`);
  } catch (err: any) {
    console.error('❌ addPost error:', err.message, err);
    throw err;
  }
}
