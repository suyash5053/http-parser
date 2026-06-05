import net from "node:net";
import toTitleCase from "./toTitleCase";

function sendResponse(
  socket: net.Socket,
  statusCode: number,
  statusText: string,
  headers: Record<string, string>,
  body: string,
): void {
  const protocol = "HTTP/1.1";
  const buffer = [];
  const responseStatusLine = `${protocol} ${statusCode} ${statusText}\r\n`;
  buffer.push(responseStatusLine);
  for (const [key, value] of Object.entries(headers)) {
    const line = `${toTitleCase(key)}: ${value}\r\n`;
    buffer.push(line);
  }
  const bodyBuffer = Buffer.from(body, "utf8");
  const contentLength = bodyBuffer.length;
  buffer.push(`Content-Length: ${contentLength}\r\n`);
  buffer.push("\r\n");
  buffer.push(body);

  socket.write(buffer.join(""));
}

export default sendResponse;
