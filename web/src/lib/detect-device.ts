export function detectDeviceType(userAgent: string = ''): DeviceType {
  const ua = userAgent.toLowerCase();
  return /mobile|android|iphone|ipad|ipod/.test(ua) ? DeviceType.MOBILE : DeviceType.DESKTOP;
}

export enum DeviceType {
  MOBILE = 1,
  DESKTOP = 2
}