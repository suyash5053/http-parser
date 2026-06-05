const CRLF_TERMINATOR = "\r\n";

function parseRESP(raw: string): string {
  const dataType = raw.substring(0, 1);
  const indexOfFirstCRLFTerminator = raw.indexOf(CRLF_TERMINATOR);
  if (dataType === "+") {
    return raw.slice(1, indexOfFirstCRLFTerminator);
  }

  if (dataType === "$") {
    const length: number = parseInt(
      raw.slice(1, indexOfFirstCRLFTerminator),
      10,
    );
    return raw.slice(
      indexOfFirstCRLFTerminator + 2,
      indexOfFirstCRLFTerminator + 2 + length,
    );
  }

  return "undefined";
}

export default parseRESP;

console.log(parseRESP("+OK\r\n"));
console.log(parseRESP("$3\r\nfoo\r\n"));
