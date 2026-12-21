import { useEffect, useState } from "react";
import { Renderer } from "@openuidev/react-lang";
import { library } from "./library";
import { demoStream } from "./agent";

export default function App() {
  const [lines, setLines] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setLines((n) => Math.min(n + 1, demoStream.length)), 900);
    return () => clearInterval(t);
  }, []);
  const response = demoStream.slice(0, lines).join("\n");
  return (
    <>
      <Renderer response={response} library={library} isStreaming={lines < demoStream.length} />
      <details className="lang"><summary>OpenUI Lang emitted by the agent</summary><pre>{response}</pre></details>
    </>
  );
}
