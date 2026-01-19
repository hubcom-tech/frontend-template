export default function TimeZoneAlias(z: string): string {
  const MappingAlias: Record<string, string> = {
    "Asia/Saigon": "Asia/Ho_Chi_Minh",
    "Asia/Calcutta": "Asia/Kolkata",
    "Europe/Kiev": "Europe/Kyiv",
    "US/Eastern": "America/New_York",
    "US/Central": "America/Chicago",
    "US/Pacific": "America/Los_Angeles",
  };
  return MappingAlias[z as keyof typeof MappingAlias] || z;
}
