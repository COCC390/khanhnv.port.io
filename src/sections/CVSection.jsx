import { useEffect, useState } from 'react'
import { getContentAssetURL } from '../data/publicContent.js'
import { readWordDocument } from '../data/wordDocument.js'

const WORD_CONTENT_TYPE = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

async function loadCV(url, signal) {
  const response = await fetch(url, {
    cache: 'no-cache',
    headers: { Accept: WORD_CONTENT_TYPE },
    signal,
  })

  if (response.status === 404 || response.headers.get('Content-Type')?.startsWith('text/html')) {
    return { status: 'missing' }
  }
  if (!response.ok) return { status: 'error' }

  const buffer = await response.arrayBuffer()

  try {
    const blocks = await readWordDocument(buffer)
    if (blocks.length) return { status: 'ready', blocks }
  } catch {
    // Keep the original file available when the browser cannot render a preview.
  }

  return { status: 'download' }
}

function renderRuns(runs) {
  return runs.map(({ text, bold, italic, underline }, index) => {
    let content = text
    if (bold) content = <strong>{content}</strong>
    if (italic) content = <em>{content}</em>
    if (underline) content = <u>{content}</u>
    return <span key={index}>{content}</span>
  })
}

function renderBlocks(blocks) {
  return blocks.map((block, index) => {
    if (block.kind === 'table') {
      return (
        <div className="cv__table" key={index}>
          <table>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, columnIndex) => (
                    <td key={columnIndex}>{renderBlocks(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }

    if (block.kind === 'list') {
      return (
        <ul key={index}>
          {block.items.map((runs, itemIndex) => <li key={itemIndex}>{renderRuns(runs)}</li>)}
        </ul>
      )
    }

    const Paragraph = block.heading
    return <Paragraph key={index}>{renderRuns(block.runs)}</Paragraph>
  })
}

export default function CVSection({ name, file = 'cv.docx', onReady }) {
  const [result, setResult] = useState({ status: 'loading' })
  const wordURL = /\.docx$/i.test(file) ? getContentAssetURL(file) : null

  useEffect(() => {
    if (!wordURL) return

    const controller = new AbortController()
    loadCV(wordURL, controller.signal).then((data) => {
      if (!controller.signal.aborted) setResult(data)
    }).catch(() => {
      if (!controller.signal.aborted) setResult({ status: 'error' })
    })

    return () => controller.abort()
  }, [wordURL])

  const status = wordURL ? result.status : 'missing'
  const canDownload = status === 'ready' || status === 'download'

  useEffect(() => {
    if (status !== 'loading') onReady?.()
  }, [onReady, status])

  return (
    <div className="cv">
      {canDownload && <a className="cv__download" href={wordURL} download>Download Word (.docx)</a>}
      {status === 'ready' ? (
        <article className="cv__preview" aria-label="CV preview">
          {renderBlocks(result.blocks)}
        </article>
      ) : (
        <>
          <p className="cv__name">{name}</p>
          {status === 'loading' && <p role="status">Loading CV…</p>}
          {status === 'missing' && <p>No CV published yet.</p>}
          {status === 'download' && <p>Preview unavailable. Download the Word file to view it.</p>}
          {status === 'error' && <p>The CV is temporarily unavailable.</p>}
        </>
      )}
    </div>
  )
}
