export function parseDateToTimeStamp(date: Date): number {
    return Math.floor(date.getTime() / 1000);
}

export function parseTimeStampToDate(unixTimestamp: number): Date {
    return  new Date(unixTimestamp * 1000);
}

export function getTimestampNow(): number {
    return Math.floor(Date.now() / 1000);
}