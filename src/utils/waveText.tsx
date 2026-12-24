export default function WaveText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, index) =>
        part.trim() === "" ? (
          part
        ) : (
          <span key={index} data-wave-highlight="true">
            {part}
          </span>
        )
      )}
    </>
  );
}
