"use client";
import { useState, useMemo } from "react";

function computeDiff(a: string, b: string): { type: "same" | "added" | "removed"; text: string }[] {
  const linesA = a.split("\n");
  const linesB = b.split("\n");
  const result: { type: "same" | "added" | "removed"; text: string }[] = [];
  const setA = new Set(linesA);
  const setB = new Set(linesB);

  let i = 0, j = 0;
  while (i < linesA.length || j < linesB.length) {
    if (i < linesA.length && j < linesB.length && linesA[i] === linesB[j]) {
      result.push({ type: "same", text: linesA[i] });
      i++; j++;
    } else if (i < linesA.length && !setB.has(linesA[i])) {
      result.push({ type: "removed", text: linesA[i] });
      i++;
    } else if (j < linesB.length && !setA.has(linesB[j])) {
      result.push({ type: "added", text: linesB[j] });
      j++;
    } else {
      if (i < linesA.length) { result.push({ type: "removed", text: linesA[i] }); i++; }
      if (j < linesB.length) { result.push({ type: "added", text: linesB[j] }); j++; }
    }
  }
  return result;
}

const colors = { same: "", added: "bg-green-500/10 text-green-300", removed: "bg-red-500/10 text-red-300" };
const prefixes = { same: " ", added: "+", removed: "-" };

export default function Home() {
  const [left, setLeft] = useState("const hello = 'world';\nconsole.log(hello);\n// old comment");
  const [right, setRight] = useState("const hello = 'world';\nconsole.log(hello, '!');\n// new comment\n// extra line");

  const diff = useMemo(() => computeDiff(left, right), [left, right]);
  const added = diff.filter((d) => d.type === "added").length;
  const removed = diff.filter((d) => d.type === "removed").length;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">🔀 Diff Viewer</h1>
      <p className="text-gray-400 mb-6">Compare two text blocks side by side</p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-sm text-gray-400 block mb-1">Original</label>
          <textarea value={left} onChange={(e) => setLeft(e.target.value)} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm font-mono min-h-[150px] resize-none" />
        </div>
        <div>
          <label className="text-sm text-gray-400 block mb-1">Modified</label>
          <textarea value={right} onChange={(e) => setRight(e.target.value)} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm font-mono min-h-[150px] resize-none" />
        </div>
      </div>

      <div className="flex gap-4 mb-4 text-sm">
        <span className="text-green-400">+{added} added</span>
        <span className="text-red-400">-{removed} removed</span>
        <span className="text-gray-400">{diff.filter((d) => d.type === "same").length} unchanged</span>
      </div>

      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
        <div className="font-mono text-sm">
          {diff.map((d, i) => (
            <div key={i} className={`flex ${colors[d.type]} border-b border-gray-800/30`}>
              <span className="w-8 text-center text-gray-600 border-r border-gray-800/30 py-0.5 select-none">{i + 1}</span>
              <span className="w-6 text-center text-gray-500 py-0.5 select-none">{prefixes[d.type]}</span>
              <span className="flex-1 px-2 py-0.5 whitespace-pre">{d.text}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
