const CRLF_TERMINATOR = "\r\n";

function parseRESP(
  raw: string,
  offset: number,
): { value: unknown; nextOffset: number } {
  const dataType = raw[offset];
  const indexOfFirstCRLFTerminator = raw.indexOf(CRLF_TERMINATOR, offset);

  if (dataType === "+") {
    return {
      value: raw.slice(offset + 1, indexOfFirstCRLFTerminator),
      nextOffset: indexOfFirstCRLFTerminator + 2,
    };
  }

  if (dataType === "$") {
    const length: number = parseInt(
      raw.slice(offset + 1, indexOfFirstCRLFTerminator),
      10,
    );
    return {
      value: raw.slice(
        indexOfFirstCRLFTerminator + 2,
        indexOfFirstCRLFTerminator + 2 + length,
      ),
      nextOffset: indexOfFirstCRLFTerminator + 2 + length + 2,
    };
  }

  if (dataType === "*") {
    const lengthOfArray = parseInt(
      raw.slice(offset + 1, indexOfFirstCRLFTerminator),
      10,
    );

    const resultArr: unknown[] = [];
    let currentOffset = indexOfFirstCRLFTerminator + 2;

    for (let i = 0; i < lengthOfArray; i++) {
      const parsed = parseRESP(raw, currentOffset);
      resultArr.push(parsed.value);
      currentOffset = parsed.nextOffset;
    }

    return { value: resultArr, nextOffset: currentOffset };
  }

  return { value: undefined, nextOffset: offset };
}

export default parseRESP;

//testing content
const raw = "*3\r\n$3\r\nSET\r\n$3\r\nfoo\r\n$3\r\nbar\r\n";
const result = parseRESP(raw, 0);
console.log(result.value);
