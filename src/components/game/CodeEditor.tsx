import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { createTheme } from "@uiw/codemirror-themes";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { tags as t } from "@lezer/highlight";
import { useMemo } from "react";
import type { Language } from "@/lib/arena/rules";

const theme = createTheme({
  theme: "dark",
  settings: {
    background: "#110c0d",
    foreground: "#ece6e1",
    caret: "#ff6a47",
    selection: "#5a1c2388",
    selectionMatch: "#5a1c2355",
    lineHighlight: "#ffffff08",
    gutterBackground: "#110c0d",
    gutterForeground: "#756a6c",
    fontFamily: '"JetBrains Mono", monospace',
  },
  styles: [
    { tag: [t.keyword, t.operatorKeyword, t.controlKeyword], color: "#ff7a5c" },
    { tag: [t.string, t.regexp], color: "#e5bd72" },
    { tag: [t.number, t.bool, t.null], color: "#f2a08f" },
    { tag: [t.comment], color: "#8d8183", fontStyle: "italic" },
    { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#9fc2dd" },
    { tag: [t.operator, t.punctuation], color: "#a8a0a2" },
  ],
});

interface Props {
  language: Language;
  value: string;
  onChange: (v: string) => void;
  /** Ctrl/Cmd + Entrée */
  onRun: () => void;
  readOnly?: boolean;
}

export const CodeEditor = ({ language, value, onChange, onRun, readOnly }: Props) => {
  const extensions = useMemo(
    () => [language === "python" ? python() : javascript(), EditorView.lineWrapping, EditorView.contentAttributes.of({ "aria-label": "Éditeur de code" })],
    [language],
  );
  return (
    <div
      onKeyDownCapture={(e) => {
        if (e.key !== "Enter" || !(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        e.stopPropagation();
        onRun();
      }}
    >
      <CodeMirror
        value={value}
        onChange={onChange}
        theme={theme}
        extensions={extensions}
        readOnly={readOnly}
        minHeight="260px"
        maxHeight="60vh"
        basicSetup={{ tabSize: language === "python" ? 4 : 2, foldGutter: false, autocompletion: false }}
        className="overflow-hidden rounded-md border text-[15px] focus-within:border-ember"
      />
    </div>
  );
};
