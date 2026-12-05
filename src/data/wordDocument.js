const ZIP_FOOTER_SIZE = 22
const MAX_XML_SIZE = 4 * 1024 * 1024
const decoder = new TextDecoder()

function findZipFooter(view) {
  const lastOffset = view.byteLength - ZIP_FOOTER_SIZE
  const firstOffset = Math.max(0, lastOffset - 0xffff)

  for (let offset = lastOffset; offset >= firstOffset; offset--) {
    if (view.getUint32(offset, true) === 0x06054b50 &&
        offset + ZIP_FOOTER_SIZE + view.getUint16(offset + 20, true) === view.byteLength) {
      return offset
    }
  }

  throw new Error('Invalid Word archive')
}

function findDocumentEntry(buffer) {
  const view = new DataView(buffer)
  const footer = findZipFooter(view)
  const entryCount = view.getUint16(footer + 10, true)
  let offset = view.getUint32(footer + 16, true)
  const end = offset + view.getUint32(footer + 12, true)

  // Word may store sizes in a data descriptor. Read them from the central directory.
  for (let entry = 0; entry < entryCount && end <= footer && offset + 46 <= end; entry++) {
    if (view.getUint32(offset, true) !== 0x02014b50) break

    const nameLength = view.getUint16(offset + 28, true)
    const nameOffset = offset + 46
    const nextOffset = nameOffset + nameLength + view.getUint16(offset + 30, true) +
      view.getUint16(offset + 32, true)
    if (nextOffset > end) break

    const name = decoder.decode(new Uint8Array(buffer, nameOffset, nameLength))

    if (name === 'word/document.xml') {
      const header = view.getUint32(offset + 42, true)
      const method = view.getUint16(offset + 10, true)
      const compressedSize = view.getUint32(offset + 20, true)
      const size = view.getUint32(offset + 24, true)
      const isEncrypted = view.getUint16(offset + 8, true) & 1

      if (isEncrypted || size > MAX_XML_SIZE || header + 30 > footer ||
          view.getUint32(header, true) !== 0x04034b50) break

      const start = header + 30 + view.getUint16(header + 26, true) +
        view.getUint16(header + 28, true)
      if (start + compressedSize > footer) break

      return { method, size, data: new Uint8Array(buffer, start, compressedSize) }
    }

    offset = nextOffset
  }

  throw new Error('Word document content is unavailable')
}

async function readDocumentXML(buffer) {
  const { data, method, size } = findDocumentEntry(buffer)
  if (method === 0 && data.length === size) return decoder.decode(data)
  if (method !== 8) throw new Error('Unsupported Word archive compression')

  const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  const reader = stream.getReader()
  const xml = new Uint8Array(size)
  let offset = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (offset + value.length > size) throw new Error('Invalid Word document size')

      xml.set(value, offset)
      offset += value.length
    }
  } finally {
    await reader.cancel()
  }

  if (offset !== size) throw new Error('Incomplete Word document')
  return decoder.decode(xml)
}

function child(element, name) {
  return Array.from(element?.children ?? []).find((node) => (
    node.namespaceURI === element.namespaceURI && node.localName === name
  ))
}

function attribute(element, name) {
  return element?.getAttributeNS(element.namespaceURI, name)
}

function readRun(run) {
  const text = Array.from(run.children, (node) => {
    if (node.localName === 't') return node.textContent
    if (node.localName === 'br' || node.localName === 'cr') return '\n'
    if (node.localName === 'tab') return '    '
    return ''
  }).join('')

  const properties = child(run, 'rPr')
  const hasFlag = (name) => {
    const flag = child(properties, name)
    return Boolean(flag) && !['off', 'false', '0', 'none'].includes(attribute(flag, 'val'))
  }

  return { text, bold: hasFlag('b'), italic: hasFlag('i'), underline: hasFlag('u') }
}

function readBlocks(container) {
  const blocks = []

  for (const node of container.children) {
    if (node.namespaceURI !== container.namespaceURI) continue

    if (node.localName === 'p') {
      const runs = Array.from(node.getElementsByTagNameNS(node.namespaceURI, 'r'), readRun)
      if (!runs.some(({ text }) => text.trim())) continue

      const properties = child(node, 'pPr')
      const style = attribute(child(properties, 'pStyle'), 'val') ?? ''
      const listID = attribute(child(child(properties, 'numPr'), 'numId'), 'val')

      if (listID && listID !== '0') {
        const list = blocks.at(-1)
        if (list?.kind === 'list' && list.id === listID) list.items.push(runs)
        else blocks.push({ kind: 'list', id: listID, items: [runs] })
      } else {
        const heading = /^(title|heading\s*1)$/i.test(style) ? 'h2' :
          /^heading\s*\d+$/i.test(style) ? 'h3' : 'p'
        blocks.push({ kind: 'paragraph', heading, runs })
      }
    } else if (node.localName === 'tbl') {
      const rows = Array.from(node.children).filter((row) => row.localName === 'tr').map((row) => (
        Array.from(row.children).filter((cell) => cell.localName === 'tc').map(readBlocks)
      ))
      if (rows.length) blocks.push({ kind: 'table', rows })
    } else if (node.localName === 'sdt') {
      const contents = child(node, 'sdtContent')
      if (contents) blocks.push(...readBlocks(contents))
    }
  }

  return blocks
}

export async function readWordDocument(buffer) {
  const source = await readDocumentXML(buffer)
  const documentXML = new DOMParser().parseFromString(source, 'application/xml')
  const body = child(documentXML.documentElement, 'body')
  if (!body) throw new Error('Invalid Word document')

  return readBlocks(body)
}
