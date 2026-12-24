import Markdown from 'react-markdown'
import gfm from 'remark-gfm'
export default function Reader({ body }) {
  return (
    <div className="prose">
      <Markdown remarkPlugins={[gfm]} skipHtml>
        {body}
      </Markdown>
    </div>
  )
}
