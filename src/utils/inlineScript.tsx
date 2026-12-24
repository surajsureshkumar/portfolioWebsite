export default function InlineScript({
  code,
  type,
}: {
  code: string;
  type?: string;
}) {
  return <script type={type} dangerouslySetInnerHTML={{ __html: code }} />;
}
