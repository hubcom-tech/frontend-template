import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useToastModified } from '@/hooks/toast/use-toast';
import Clipboard from '@react-native-clipboard/clipboard';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


const { showSuccess } = useToastModified();

export const BLUR_HASH =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export const getTimePassed = (time: number) => {
  if (!time) return '0s ago';
  const currentDate = new Date();
  const transactionDate = new Date(time);
  const passedTime = currentDate.getTime() - transactionDate.getTime();
  const passedTimeInSeconds = Math.floor(passedTime / 1000);
  const passedTimeInMinutes = Math.floor(passedTime / 60000);
  const passedTimeInHours = Math.floor(passedTime / 3600000);
  const passedTimeInDays = Math.floor(passedTime / 86400000);
  if (passedTimeInDays > 0) return `${passedTimeInDays}d ago`;
  if (passedTimeInHours > 0) return `${passedTimeInHours}h ago`;
  if (passedTimeInMinutes > 0) return `${passedTimeInMinutes}m ago`;
  return `${passedTimeInSeconds}s ago`;
};

export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Format USD value with full precision (2 decimals)
 * Examples: 1000 -> $1,000.00, 100000.12 -> $100,000.12
 */
export const formatUsdValue = (src: any): string => {
  if (src === null || src === undefined || src === '') return '$-';
  const number = Number(src);
  if (isNaN(number)) return '$-';
  if (number === 0) return '$0.00';

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(number);
};

export const formatPhoneNumber = (phoneNumber: string) => {
  return phoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
};

export const formatEmail = (email: string) => {
  return email.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
};

export const formatPercentage = (
  number?: number | null,
  minimumFractionDigits: number = 0,
  maximumFractionDigits: number = 2,
): string => {
  if (!number || number === 0.0) return '-';
  return `${number.toLocaleString('en-US', {
    minimumFractionDigits,
    maximumFractionDigits,
  })} %`;
};

export const formatNumberToText = (src: any) => {
  if (!src || !/^\d*\.?\d*$/.test(src)) return '-';
  const locale = 'en-US';
  const number = Number(src);

  if (!number || number === 0.0) return '-';
  if (number >= 1000000000000) return `${(number / 1000000000000).toFixed(1)} T`;
  if (number >= 1000000000) return `${(number / 1000000000).toFixed(1)} B`;
  if (number >= 1000000) return `${(number / 1000000).toFixed(1)} M`;

  if (number >= 100000) {
    return number.toLocaleString(locale, {
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
      useGrouping: true,
    });
  }

  if (number >= 1) {
    return number.toLocaleString(locale, {
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
      useGrouping: true,
    });
  }

  if (number >= 0.01) {
    return number.toLocaleString(locale, {
      maximumFractionDigits: 4,
      minimumFractionDigits: 2,
      useGrouping: true,
    });
  }

  if (number >= 0.00001) {
    return number.toLocaleString(locale, {
      maximumFractionDigits: 5,
      minimumFractionDigits: 3,
      useGrouping: true,
    });
  }

  return number.toString();
};

export const formatTruncate = (text: string, first: number = 6, last: number = 6) => {
  if (!text) return text;
  if (text.length <= first + last) return text;
  return text.slice(0, first) + '...' + text.slice(-last);
};

export function formatDateToRelative(dateStr: Date) {
  const date = new Date(dateStr);
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
    { label: 'second', seconds: 1 },
  ];

  for (let i of intervals) {
    const count = Math.floor(seconds / i.seconds);
    if (count >= 1) {
      return `${count} ${i.label}${count > 1 ? 's' : ''} ago`;
    }
  }

  return 'just now';
}

export default function TimeZoneAlias(z: string): string {
  const MappingAlias: Record<string, string> = {
    'Asia/Saigon': 'Asia/Ho_Chi_Minh',
    'Asia/Calcutta': 'Asia/Kolkata',
    'Europe/Kiev': 'Europe/Kyiv',
    'US/Eastern': 'America/New_York',
    'US/Central': 'America/Chicago',
    'US/Pacific': 'America/Los_Angeles',
  };
  return MappingAlias[z as keyof typeof MappingAlias] || z;
}

export function handleCopyToClipboard(text: string) {
  Clipboard.setString(text);
  showSuccess({ title: 'Copied to clipboard' });
}
