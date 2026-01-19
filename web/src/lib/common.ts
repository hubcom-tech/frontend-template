import { ReadonlyURLSearchParams } from "next/navigation";
import queryString from "query-string";
import { memoized } from "./cache-utils";
import { toast } from "sonner";
export const IS_BROWSER = typeof window !== "undefined";

export const formatDate = memoized((date: any) => {
  if (!date) return "-";
  if (typeof date === "string") date = new Date(date);
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
});

export const formatDateTime = memoized((date: any) => {
  if (!date) return "-";
  if (typeof date === "string") date = new Date(date);
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
  });
});

export const formatPhoneNumber = memoized((phoneNumber: string) => {
  return phoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
});

export const formatEmail = memoized((email: string) => {
  return email.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
});

export const formatPercentage = memoized(
  (
    number?: number | null,
    minimumFractionDigits: number = 0,
    maximumFractionDigits: number = 2
  ): string => {
    if (!number || number === 0.0) return "-";
    return `${number.toLocaleString("en-US", {
      minimumFractionDigits,
      maximumFractionDigits,
    })} %`;
  }
);

export const formatNumberToText = memoized((src: any): string => {
  if (!src || !/^\d*\.?\d*$/.test(src)) return "-";
  const locale = "en-US";
  const number = Number(src);

  if (!number || number === 0.0) return "-";
  if (number >= 1000000000000)
    return `${(number / 1000000000000).toFixed(1)} T`;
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
    // First format with the 5-decimal precision
    const formatted = number.toLocaleString(locale, {
      maximumFractionDigits: 5,
      minimumFractionDigits: 3,
      useGrouping: true,
    });

    // If the formatted number rounds up to >= 0.01, reformat with 2-decimal precision
    const numericValue = parseFloat(formatted.replace(/,/g, ""));
    if (numericValue >= 0.01) {
      return numericValue.toLocaleString(locale, {
        maximumFractionDigits: 4,
        minimumFractionDigits: 2,
        useGrouping: true,
      });
    }

    return formatted;
  }

  return formatSubscript(number.toString());
});

export const formatBlockchainCode = memoized((code: string) => {
  if (!code) return code;

  if (code === "bsc") return "BSC";
  // convert to uppercase the first letter of the code
  return code.charAt(0).toUpperCase() + code.slice(1);
});

function formatSubscript(numberString: string): string {
  if (numberString === "-") return numberString;
  if (numberString === "0") return "0";
  if (numberString === "") return "";

  const str = Number(numberString).toFixed(30);
  const match = str.match(/^0\.(0+)(\d+)/);

  if (!match) {
    return numberString;
  }

  const zeroCount = match[1].length;
  let digits = match[2];

  if (zeroCount >= 5) {
    const subscriptMap = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
    const subscript = zeroCount
      .toString()
      .split("")
      .map((d) => subscriptMap[+d])
      .join("");
    digits = digits.length > 5 ? digits.slice(0, 1) : digits.slice(0, 6);
    return `0.0${subscript}${digits}`;
  }

  return numberString;
}

export const formatTruncate = memoized(
  (text: string, first: number = 6, last: number = 6) => {
    if (!text) return text;
    if (text.length <= first + last) return text;
    return text.slice(0, first) + "..." + text.slice(-last);
  }
);

//We can't memoized this because we need to get the current date
export const getTimePassed = (time: number) => {
  if (!time) return "0s ago";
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

export const defaultIcons =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgdmlld0JveD0iMCAwIDI1NiAyNTYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xNTcyN18xMzkzNCkiPgo8cGF0aCBkPSJNMTI4IDI1NkMxOTguNjkyIDI1NiAyNTYgMTk4LjY5MiAyNTYgMTI4QzI1NiA1Ny4zMDc2IDE5OC42OTIgMCAxMjggMEM1Ny4zMDc2IDAgMCA1Ny4zMDc2IDAgMTI4QzAgMTk4LjY5MiA1Ny4zMDc2IDI1NiAxMjggMjU2WiIgZmlsbD0iI0JEQzVEMSIvPgo8cGF0aCBkPSJNMjA1LjE4MiAxNjguNTkzTDE3OS40MyAxOTYuMTAzQzE3OC44NzMgMTk2LjcgMTc4LjE5OSAxOTcuMTc3IDE3Ny40NDkgMTk3LjUwNEMxNzYuNjk4IDE5Ny44MyAxNzUuODg5IDE5Ny45OTkgMTc1LjA3IDE5OEg1Mi45OTIxQzUyLjQwOTggMTk4IDUxLjg0MDMgMTk3LjgzIDUxLjM1MzMgMTk3LjUxMkM1MC44NjYyIDE5Ny4xOTQgNTAuNDgyOCAxOTYuNzQyIDUwLjI0OTggMTk2LjIxQzUwLjAxNyAxOTUuNjc5IDQ5Ljk0NDggMTk1LjA5MSA1MC4wNDIxIDE5NC41MTlDNTAuMTM5MyAxOTMuOTQ3IDUwLjQwMTkgMTkzLjQxNiA1MC43OTc2IDE5Mi45OUw3Ni41MjExIDE2NS40OEM3Ny4wNzgyIDE2NC44ODIgNzcuNzUyOCAxNjQuNDA1IDc4LjUwMjggMTY0LjA4Qzc5LjI1MyAxNjMuNzUzIDgwLjA2MjUgMTYzLjU4NCA4MC44ODExIDE2My41ODRIMjAyLjk1OUMyMDMuNTQ3IDE2My41NzEgMjA0LjEyNCAxNjMuNzMyIDIwNC42MjEgMTY0LjA0NkMyMDUuMTE2IDE2NC4zNjIgMjA1LjUwNyAxNjQuODE1IDIwNS43NDYgMTY1LjM1QzIwNS45ODMgMTY1Ljg4NSAyMDYuMDU3IDE2Ni40NzkgMjA1Ljk1NiAxNjcuMDU2QzIwNS44NTYgMTY3LjYzNCAyMDUuNTg3IDE2OC4xNjggMjA1LjE4MiAxNjguNTkzWk0xNzkuNDMgMTEzLjE4MUMxNzguODcgMTEyLjU4NyAxNzguMTk2IDExMi4xMTIgMTc3LjQ0NiAxMTEuNzg2QzE3Ni42OTcgMTExLjQ1OSAxNzUuODg5IDExMS4yODkgMTc1LjA3IDExMS4yODVINTIuOTkyMUM1Mi40MDk4IDExMS4yODUgNTEuODQwMyAxMTEuNDU0IDUxLjM1MzMgMTExLjc3MkM1MC44NjYyIDExMi4wOSA1MC40ODI4IDExMi41NDMgNTAuMjQ5OCAxMTMuMDc0QzUwLjAxNyAxMTMuNjA2IDQ5Ljk0NDggMTE0LjE5NCA1MC4wNDIxIDExNC43NjZDNTAuMTM5MyAxMTUuMzM4IDUwLjQwMTkgMTE1Ljg2OSA1MC43OTc2IDExNi4yOTRMNzYuNTIxMSAxNDMuODE5Qzc3LjA4MDMgMTQ0LjQxNCA3Ny43NTUzIDE0NC44ODkgNzguNTA0OSAxNDUuMjE1Qzc5LjI1NDYgMTQ1LjU0MSA4MC4wNjMxIDE0NS43MTIgODAuODgxMSAxNDUuNzE3SDIwMi45NTlDMjAzLjU0IDE0NS43MTIgMjA0LjEwOCAxNDUuNTQxIDIwNC41OTIgMTQ1LjIyMkMyMDUuMDc3IDE0NC45MDMgMjA1LjQ1OCAxNDQuNDUgMjA1LjY5IDE0My45MTlDMjA1LjkyMSAxNDMuMzg4IDIwNS45OTEgMTQyLjgwMiAyMDUuODk0IDE0Mi4yMzFDMjA1Ljc5NiAxNDEuNjYxIDIwNS41MzQgMTQxLjEzMSAyMDUuMTM5IDE0MC43MDZMMTc5LjQzIDExMy4xODFaTTUyLjk5MjEgOTMuNDE3NUgxNzUuMDdDMTc1Ljg4OSA5My40MTY4IDE3Ni42OTggOTMuMjQ3OSAxNzcuNDQ5IDkyLjkyMTdDMTc4LjE5OSA5Mi41OTUzIDE3OC44NzMgOTIuMTE4NCAxNzkuNDMgOTEuNTIwN0wyMDUuMTgyIDY0LjAxMDNDMjA1LjQ4NSA2My42OTI1IDIwNS43MTIgNjMuMzEyIDIwNS44NDkgNjIuODk2MUMyMDUuOTg3IDYyLjQ4MDQgMjA2LjAzIDYyLjAzOTYgMjA1Ljk3NiA2MS42MDUyQzIwNS45MjMgNjEuMTcwOSAyMDUuNzcyIDYwLjc1MzcgMjA1LjUzOCA2MC4zODM2QzIwNS4zMDUgNjAuMDEzNCAyMDQuOTkxIDU5LjY5OTMgMjA0LjYyIDU5LjQ2MzlDMjA0LjEyNCA1OS4xNDk3IDIwMy41NDcgNTguOTg4NCAyMDIuOTU5IDU5LjAwMDZIODAuODgxMUM4MC4wNjI1IDU5LjAwMTUgNzkuMjUzIDU5LjE3MDQgNzguNTAyOCA1OS40OTY2Qzc3Ljc1MjggNTkuODIzIDc3LjA3ODIgNjAuMjk5NyA3Ni41MjExIDYwLjg5NzNMNTAuNzk3NiA4OC40MDc2QzUwLjQwMTkgODguODMzMyA1MC4xMzkzIDg5LjM2NDUgNTAuMDQyMSA4OS45MzY0QzQ5Ljk0NDggOTAuNTA4MyA1MC4wMTcgOTEuMDk2IDUwLjI0OTggOTEuNjI3N0M1MC40ODI4IDkyLjE1OTQgNTAuODY2MiA5Mi42MTE4IDUxLjM1MzMgOTIuOTI5N0M1MS44NDAzIDkzLjI0NzYgNTIuNDA5OCA5My40MTcxIDUyLjk5MjEgOTMuNDE3NVoiIGZpbGw9IndoaXRlIi8+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTU3MjdfMTM5MzQiPgo8cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K";

interface QueryParams {
  [key: string]:
    | string
    | number
    | boolean
    | null
    | undefined
    | (string | number | boolean)[];
}

export const createQueryUrl = (
  pathname: string,
  searchParams: ReadonlyURLSearchParams,
  paramsToAdd: QueryParams[] = [],
  paramsToRemove: string[] = []
): string => {
  // Parse current query parameters
  let currentQuery = queryString.parse(searchParams.toString());

  // Add new parameters
  const queryParams = Object.assign({}, ...paramsToAdd);
  currentQuery = { ...currentQuery, ...queryParams };

  // Remove specified parameters
  paramsToRemove.forEach((param) => {
    delete currentQuery[param];
  });

  // Stringify the updated query parameters
  const queryStringified = queryString.stringify(currentQuery, {
    skipNull: true,
  });

  return `${pathname}?${queryStringified}`;
};

export function parseAllSearchParams(
  searchParams: ReadonlyURLSearchParams
): Record<string, number | string | (number | string)[]> {
  const parsedParams: Record<string, number | string | (number | string)[]> =
    {};

  searchParams.forEach((value, key) => {
    if (value === "") return;

    const parsedValue = isNaN(Number(value)) ? value : Number(value);

    if (parsedParams[key]) {
      if (Array.isArray(parsedParams[key])) {
        (parsedParams[key] as (number | string)[]).push(parsedValue);
      } else {
        parsedParams[key] = [parsedParams[key] as number | string, parsedValue];
      }
    } else {
      parsedParams[key] = parsedValue;
    }
  });

  return parsedParams;
}

//We can't memoized this because we need to get the current date
export function formatDateToRelative(date: Date | string, now?: Date | string) {
  if (!date) return "-";
  if (typeof date === "string") date = new Date(date);

  const currentTime = now
    ? typeof now === "string"
      ? new Date(now)
      : now
    : new Date();
  const diffInMs = date.getTime() - currentTime.getTime();
  const diffInSeconds = Math.abs(Math.floor(diffInMs / 1000));
  const isFuture = diffInMs > 0;

  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
    { label: "second", seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count >= 1) {
      const plural = count > 1 ? "s" : "";
      return isFuture
        ? `in ${count} ${interval.label}${plural}`
        : `${count} ${interval.label}${plural} ago`;
    }
  }

  return isFuture ? "in a moment" : "just now";
}

export const convertSecondToRelativeText = memoized(
  (seconds: number): string => {
    if (seconds < 0) return "0 secs";

    // Less than 60 seconds -> show seconds
    if (seconds < 60) {
      return `${seconds} secs`;
    }

    // Less than 60 minutes -> show minutes
    const minutes = seconds / 60;
    if (minutes < 60) {
      return `${minutes} min`;
    }

    // Less than 24 hours -> show hours
    const hours = minutes / 60;
    if (hours < 24) {
      return `${hours.toFixed(1)} hours`;
    }

    // Less than 1 month (30 days) -> show days
    const days = hours / 24;
    if (days < 30) {
      return `${Math.floor(days)} day${Math.floor(days) === 1 ? "" : "s"}`;
    }

    // Less than 1 year (365 days) -> show months
    const months = days / 30;
    if (months < 12) {
      return `${Math.floor(months)} month${
        Math.floor(months) === 1 ? "" : "s"
      }`;
    }

    // 1 year or more -> show years
    const years = days / 365;
    return `${Math.floor(years)} year${Math.floor(years) === 1 ? "" : "s"}`;
  }
);

export function handleCopyToClipboard(text: string) {
  navigator.clipboard.writeText(text);
  toast.success("Copied to clipboard");
}

export function isExpiredDate(date: Date | string) {
  if (!date) return false;
  if (typeof date === "string") date = new Date(date);
  return date < new Date();
}

export interface DecodedJwt {
  nbf: number;
  exp: number;
  iss: string;
  client_id: string;
  sub: string;
  auth_time: number;
  idp: string;
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"?: string;
  "http://schemas.microsoft.com/identity/claims/userid"?: string;
  "http://schemas.microsoft.com/identity/claims/accountid"?: string;
  "http://schemas.microsoft.com/identity/claims/tenantid"?: string;
  "http://schemas.microsoft.com/identity/claims/tenantcustomerid"?: string;
  accountid?: string; // Fallback or short alias if existing
  jti: string;
  iat: number;
  scope: string[];
  amr: string[];
  [key: string]: any;
}

export function parseJwt(token: string): DecodedJwt | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}
