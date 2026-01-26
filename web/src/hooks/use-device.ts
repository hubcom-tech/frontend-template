import { useState, useEffect } from 'react';
import { DeviceType } from '@/lib/detect-device';

export function useDevice() {
  const [device, setDevice] = useState<DeviceType>(DeviceType.DESKTOP);

  useEffect(() => {
    const checkDevice = () => {
      const isMobile = window.matchMedia('(max-width: 768px)').matches;
      setDevice(isMobile ? DeviceType.MOBILE : DeviceType.DESKTOP);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return device;
}
