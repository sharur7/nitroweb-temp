'use client';

import { useEffect, useState } from 'react';
import { getAvatarById } from '@/components/creator-pass/avatars';

interface LeaderboardAvatarProps {
  avatarId: number;
  imageUrl: string | null;
  name: string;
  isTop3?: boolean;
  size?: 'md' | 'lg' | 'row' | 'modal';
}

export default function LeaderboardAvatar({
  avatarId,
  imageUrl,
  name,
  isTop3 = false,
  size = 'md',
}: LeaderboardAvatarProps) {
  const dim =
    size === 'modal'
      ? 'h-[5.6rem] w-[5.6rem] rounded-[22px] sm:h-[6.4rem] sm:w-[6.4rem]'
      : size === 'lg'
        ? 'h-[4.8rem] w-[4.8rem] rounded-[18px] sm:h-[5.6rem] sm:w-[5.6rem]'
        : size === 'row'
          ? 'h-[3.2rem] w-[3.2rem] rounded-2xl sm:h-[3.4rem] sm:w-[3.4rem]'
          : 'h-[2.2rem] w-[2.2rem] rounded-xl sm:h-[2.4rem] sm:w-[2.4rem]';
  const [imageFailed, setImageFailed] = useState(false);
  const avatar = getAvatarById(avatarId);
  const showImage = Boolean(imageUrl) && !imageFailed;

  useEffect(() => {
    setImageFailed(false);
  }, [imageUrl]);

  return (
    <div
      className={`shrink-0 overflow-hidden ${dim}`}
      title={name}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl!}
          alt=""
          width={58}
          height={58}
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
