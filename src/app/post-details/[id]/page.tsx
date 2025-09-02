'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import AppHeader from '@/app/components/AppHeader/appHeader';
import AppFooter from '@/app/components/AppFooter/appFooter';

export default function PostDetailPageClient() {
  const { id } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/post-details/${id}`);
        if (!res.ok) throw new Error('Post not found');
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) return <div className="p-6 text-center">Loading post...</div>;
  if (!post) return <div className="p-6 text-center text-red-600">Post not found</div>;

  return (
    <>
      <AppHeader />
      <div className="max-w-3xl mx-auto my-8 px-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{post.name}</CardTitle>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="outline">{post.category}</Badge>
              {post.subcategory && <Badge variant="secondary">{post.subcategory}</Badge>}
            </div>
          </CardHeader>
          <Separator />
          <CardContent className="space-y-4 mt-4">
            <p>{post.description}</p>

            <div>
              <p className="font-semibold">Location:</p>
              <p>{post.location?.address || 'N/A'}</p>
            </div>

            <div>
              <p className="font-semibold">Seller Name:</p>
              <p>{post.seller_info?.name || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>
      </div>
      <AppFooter />
    </>
  );
}
