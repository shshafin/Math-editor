"use client";

import { useState, useRef } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

const SYMBOL_GROUPS = [
  {
    label: "Basic",
    symbols: [
      { label: "x²", insert: "x^{2}" },
      { label: "x³", insert: "x^{3}" },
      { label: "xⁿ", insert: "x^{n}" },
      { label: "x₁", insert: "x_{1}" },
      { label: "√x", insert: "\\sqrt{x}" },
      { label: "∛x", insert: "\\sqrt[3]{x}" },
      { label: "a/b", insert: "\\frac{a}{b}" },
      { label: "±", insert: "\\pm" },
      { label: "×", insert: "\\times" },
      { label: "÷", insert: "\\div" },
      { label: "≠", insert: "\\neq" },
      { label: "≤", insert: "\\leq" },
      { label: "≥", insert: "\\geq" },
    ],
  },
  {
    label: "Greek",
    symbols: [
      { label: "α", insert: "\\alpha" },
      { label: "β", insert: "\\beta" },
      { label: "γ", insert: "\\gamma" },
      { label: "δ", insert: "\\delta" },
      { label: "θ", insert: "\\theta" },
      { label: "λ", insert: "\\lambda" },
      { label: "μ", insert: "\\mu" },
      { label: "π", insert: "\\pi" },
      { label: "σ", insert: "\\sigma" },
      { label: "ω", insert: "\\omega" },
      { label: "∞", insert: "\\infty" },
    ],
  },
  {
    label: "Advanced",
    symbols: [
      { label: "∫", insert: "\\int_{a}^{b}" },
      { label: "Σ", insert: "\\sum_{i=1}^{n}" },
      { label: "Π", insert: "\\prod_{i=1}^{n}" },
      { label: "log", insert: "\\log_{a}{b}" },
      { label: "sin", insert: "\\sin(x)" },
      { label: "cos", insert: "\\cos(x)" },
      { label: "tan", insert: "\\tan(x)" },
      { label: "v⃗", insert: "\\vec{v}" },
      { label: "ⁿCₖ", insert: "\\binom{n}{k}" },
      { label: "lim", insert: "\\lim_{x \\to 0}" },
    ],
  },
];

const EXAMPLES = [
  { label: "Quadratic", formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
  { label: "Pythagorean", formula: "\\sqrt{a^2 + b^2} = c" },
  {
    label: "Integral",
    formula: "\\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}",
  },
  {
    label: "Sigma",
    formula: "\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}",
  },
];

function renderMath(latex: string): string {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      displayMode: true,
    });
  } catch {
    return latex;
  }
}

export default function MathEditor() {
  const [formula, setFormula] = useState(
    "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
  );
  const [activeGroup, setActiveGroup] = useState("Basic");
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function insertSymbol(sym: string) {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const newVal = formula.slice(0, start) + sym + " " + formula.slice(start);
    setFormula(newVal);
    setTimeout(() => {
      ta.focus();
      ta.selectionStart = ta.selectionEnd = start + sym.length + 1;
    }, 0);
  }

  function handleCopy() {
    navigator.clipboard.writeText(formula);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const activeSymbols =
    SYMBOL_GROUPS.find((g) => g.label === activeGroup)?.symbols || [];

  return (
    <div
      style={{
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        maxWidth: 720,
        margin: "0 auto",
        padding: "32px 24px",
      }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#0f172a",
            marginBottom: 4,
          }}>
          Math Equation Editor
        </h2>
        <p style={{ fontSize: 13, color: "#64748b" }}>
          Button click করো অথবা সরাসরি LaTeX লেখো
        </p>
      </div>

      {/* Examples */}
      <div style={{ marginBottom: 16 }}>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: "#94a3b8",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            marginBottom: 8,
          }}>
          Quick examples
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              onClick={() => setFormula(ex.formula)}
              style={{
                padding: "5px 14px",
                fontSize: 12,
                fontWeight: 500,
                border: "1px solid #e2e8f0",
                borderRadius: 99,
                background: "white",
                color: "#334155",
                cursor: "pointer",
                transition: "all .15s",
              }}
              onMouseOver={(e) => {
                (e.target as HTMLButtonElement).style.background = "#f8fafc";
                (e.target as HTMLButtonElement).style.borderColor = "#94a3b8";
              }}
              onMouseOut={(e) => {
                (e.target as HTMLButtonElement).style.background = "white";
                (e.target as HTMLButtonElement).style.borderColor = "#e2e8f0";
              }}>
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {/* Symbol Panel */}
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          padding: "16px",
          marginBottom: 12,
        }}>
        {/* Group tabs */}
        <div
          style={{
            display: "flex",
            gap: 4,
            marginBottom: 14,
            borderBottom: "1px solid #e2e8f0",
            paddingBottom: 0,
          }}>
          {SYMBOL_GROUPS.map((g) => (
            <button
              key={g.label}
              onClick={() => setActiveGroup(g.label)}
              style={{
                padding: "6px 14px",
                fontSize: 12,
                fontWeight: 500,
                border: "none",
                borderBottom:
                  activeGroup === g.label
                    ? "2px solid #6366f1"
                    : "2px solid transparent",
                background: "none",
                color: activeGroup === g.label ? "#6366f1" : "#64748b",
                cursor: "pointer",
                marginBottom: -1,
                transition: "all .15s",
              }}>
              {g.label}
            </button>
          ))}
        </div>

        {/* Symbol buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {activeSymbols.map((s) => (
            <button
              key={s.label}
              onClick={() => insertSymbol(s.insert)}
              style={{
                padding: "8px 14px",
                fontSize: 15,
                fontWeight: 500,
                border: "1px solid #e2e8f0",
                borderRadius: 8,
                background: "white",
                color: "#1e293b",
                cursor: "pointer",
                fontFamily: "'Georgia', serif",
                minWidth: 44,
                transition: "all .12s",
                boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
              }}
              onMouseOver={(e) => {
                const b = e.target as HTMLButtonElement;
                b.style.background = "#6366f1";
                b.style.color = "white";
                b.style.borderColor = "#6366f1";
              }}
              onMouseOut={(e) => {
                const b = e.target as HTMLButtonElement;
                b.style.background = "white";
                b.style.color = "#1e293b";
                b.style.borderColor = "#e2e8f0";
              }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input area */}
      <div style={{ position: "relative", marginBottom: 12 }}>
        <textarea
          ref={textareaRef}
          value={formula}
          onChange={(e) => setFormula(e.target.value)}
          style={{
            width: "100%",
            height: 88,
            padding: "12px 48px 12px 14px",
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontSize: 14,
            fontWeight: 500,
            color: "#1e293b",
            border: "1.5px solid #e2e8f0",
            borderRadius: 10,
            background: "white",
            resize: "none",
            outline: "none",
            lineHeight: 1.6,
            transition: "border-color .15s",
          }}
          onFocus={(e) =>
            ((e.target as HTMLTextAreaElement).style.borderColor = "#6366f1")
          }
          onBlur={(e) =>
            ((e.target as HTMLTextAreaElement).style.borderColor = "#e2e8f0")
          }
          placeholder="এখানে LaTeX লেখো..."
        />
        {/* Copy button */}
        <button
          onClick={handleCopy}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            padding: "4px 10px",
            fontSize: 11,
            fontWeight: 600,
            background: copied ? "#dcfce7" : "#f1f5f9",
            color: copied ? "#16a34a" : "#64748b",
            border: "1px solid",
            borderColor: copied ? "#bbf7d0" : "#e2e8f0",
            borderRadius: 6,
            cursor: "pointer",
            transition: "all .2s",
          }}>
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>

      {/* Preview */}
      <div
        style={{
          background: "white",
          border: "1.5px solid #e2e8f0",
          borderRadius: 12,
          padding: "24px 20px",
          minHeight: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflowX: "auto",
        }}>
        {formula.trim() ? (
          <div
            style={{ fontSize: 18, color: "#0f172a" }}
            dangerouslySetInnerHTML={{ __html: renderMath(formula) }}
          />
        ) : (
          <p style={{ color: "#cbd5e1", fontSize: 14 }}>
            formula লিখলে এখানে render হবে...
          </p>
        )}
      </div>

      {/* Footer hint */}
      <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 10 }}>
        Tip: cursor যেখানে আছে সেখানে symbol insert হবে
      </p>
    </div>
  );
}
