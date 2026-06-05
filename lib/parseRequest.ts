import { parsedRequest } from "../types";

function parseRequest(raw: string): parsedRequest {
  const headerLines = raw.split("\r\n");

  const firstLineArray = headerLines[0].split(" ");
  const method = firstLineArray[0];
  const path = firstLineArray[1];
  const protocol = firstLineArray[2];

  const headers: Record<string, string> = {};

  for (const line of headerLines.slice(1)) {
    if (line === "") continue;
    const colonIndex = line.indexOf(":");
    const key = line.slice(0, colonIndex).toLowerCase();
    const value = line.slice(colonIndex + 1).trim();
    headers[key] = value;
  }

  return {
    method,
    path,
    protocol,
    headers,
  };
}

export default parseRequest;
