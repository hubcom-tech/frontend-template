import { EXPO_PUBLIC_SITE_URL } from '@/lib/env';
import React from 'react';
import { Share, TouchableOpacity } from 'react-native';
import { Share as ShareIcon } from 'lucide-react-native';
type Props = {
  path: string;
  title?: string;
  message?: string;
};

export default function ShareDeepLinkButton({ path, title, message }: Props) {
  const handleShare = async () => {
    const url = new URL(path, EXPO_PUBLIC_SITE_URL);

    return await Share.share({
      title,
      message: message || '',
      url: url.toString(),
    });
  };

  return (
    <TouchableOpacity onPress={handleShare}>
      <ShareIcon />
    </TouchableOpacity>
  );
}
