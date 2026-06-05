'use client';

import { useEffect, useState } from 'react';
import { getAvatarById } from '@/components/creator-pass/avatars';

interface LeaderboardAvatarProps {
  avatarId: number;
  imageUrl: string | null;
  name: string;
  isTop3?: boolean;
}

export default function LeaderboardAvatar({
  avatarId,
  imageUrl,
  name,
  isTop3 = false,
}: LeaderboardAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const avatar = getAvatarById(avatarId);
  const showImage = Boolean(imageUrl) && !imageFailed;

  useEffect(() => {
    setImageFailed(false);
  }, [imageUrl]);

  return (
    <div
      className={`h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 sm:h-12 sm:w-12 ${
        isTop3 ? 'ring-[#05A3FD]/45' : 'ring-white/15'
      }`}
      title={name}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl!}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        avatar.render({ className: 'h-full w-full' })
      )}
    </div>
  );
}
