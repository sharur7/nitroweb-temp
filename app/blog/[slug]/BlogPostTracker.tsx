'use client';

import { useEffect } from 'react';
import { track } from '@/lib/posthog';

interface BlogPostTrackerProps {
  postSlug: string;
  postTitle: string;
  postAuthor?: string;
}

export function BlogPostTracker({ postSlug, postTitle, postAuthor }: BlogPostTrackerProps) {
  useEffect(() => {
    track('blog_post_viewed', {
      post_slug: postSlug,
      post_title: postTitle,
      post_author: postAuthor,
    });
  }, [postSlug, postTitle, postAuthor]);

  return null;
}
