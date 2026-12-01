import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import cpp from 'react-syntax-highlighter/dist/esm/languages/prism/cpp';
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import 'katex/dist/katex.min.css';
import './MarkdownReader.css';
import { getImageUrl } from '../utils/imageLoader';

/**
 * MarkdownReader
 * Renders a project write-up from a Markdown string.
 *
 * - Standard Markdown (headings, lists, bold, italic, links, images)
 * - Math: inline $...$ and block $$...$$ (KaTeX)
 * - Fenced code blocks with syntax highlighting, themed for light/dark
 * - Images: relative paths are resolved from src/assets
 * - Slots: a ```slot block containing a name renders slots[name], so a page
 *   can place a React component (e.g. an interactive demo) inside the Markdown
 *
 * Styling: headings and body use the main text color; blue is reserved for
 * links, amber for the h2 marker. Width and side padding come from the page.
 */

// Only the languages used in the write-ups are bundled (the full Prism build
// is ~300 languages and about 600 kB). Add a register call for a new language.
SyntaxHighlighter.registerLanguage('python', python);
SyntaxHighlighter.registerLanguage('cpp', cpp);
SyntaxHighlighter.registerLanguage('bash', bash);
SyntaxHighlighter.registerLanguage('javascript', javascript);
SyntaxHighlighter.registerLanguage('json', json);

const isDarkNow = () => document.documentElement.classList.contains('dark');

const MarkdownReader = ({ content = '', slots = {} }) => {
  const [isDark, setIsDark] = useState(isDarkNow);

  // Follow theme changes (the ThemeProvider toggles the class on <html>).
  useEffect(() => {
    const observer = new MutationObserver(() => setIsDark(isDarkNow()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full markdown-content">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          // Headings
          h1: ({ node: _node, ...props }) => (
            <h1 className="text-3xl sm:text-4xl font-bold mt-8 mb-4 text-main-text break-words" {...props} />
          ),
          h2: ({ node: _node, children, ...props }) => (
            <h2
              className="flex items-baseline gap-3 text-2xl sm:text-3xl font-bold mt-12 mb-4 text-main-text break-words"
              {...props}
            >
              <span aria-hidden="true" className="shrink-0 w-1.5 h-6 sm:h-7 rounded-full bg-accent self-center" />
              <span>{children}</span>
            </h2>
          ),
          h3: ({ node: _node, ...props }) => (
            <h3 className="text-lg sm:text-xl font-bold mt-8 mb-3 text-main-text break-words" {...props} />
          ),
          h4: ({ node: _node, ...props }) => (
            <h4 className="text-base sm:text-lg font-semibold mt-6 mb-2 text-main-text break-words" {...props} />
          ),

          // Paragraphs
          p: ({ node: _node, ...props }) => (
            <p className="text-base sm:text-[17px] text-main-text mb-4 leading-relaxed break-words" {...props} />
          ),

          // Lists: bullets outside, so wrapped lines align with the text
          ul: ({ node: _node, ...props }) => (
            <ul
              className="list-disc list-outside pl-6 text-base sm:text-[17px] text-main-text mb-4 space-y-1.5 leading-relaxed marker:text-gray-text"
              {...props}
            />
          ),
          ol: ({ node: _node, ...props }) => (
            <ol
              className="list-decimal list-outside pl-6 text-base sm:text-[17px] text-main-text mb-4 space-y-1.5 leading-relaxed marker:text-gray-text marker:font-mono"
              {...props}
            />
          ),
          li: ({ node: _node, ...props }) => <li className="pl-1 break-words" {...props} />,

          // Inline formatting: bold stays in the text color, it just gets heavier
          strong: ({ node: _node, ...props }) => <strong className="font-semibold text-main-text" {...props} />,
          em: ({ node: _node, ...props }) => <em className="italic" {...props} />,

          // Links
          a: ({ node: _node, href, ...props }) => {
            const external = href && /^https?:\/\//.test(href);
            return (
              <a
                href={href}
                className="text-primary-text underline decoration-primary-text/30 underline-offset-2 hover:decoration-accent transition-colors break-words"
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...props}
              />
            );
          },

          // Images: relative paths resolve from src/assets
          img: ({ node: _node, src, alt, ...props }) => {
            let imageSrc = src;
            if (src && !src.startsWith('http') && !src.startsWith('/')) {
              imageSrc = getImageUrl(src) || src;
            }
            return (
              <img
                src={imageSrc}
                alt={alt}
                className="w-full h-auto rounded-xl border border-line my-6 mx-auto block"
                {...props}
              />
            );
          },

          // Code: fenced blocks get highlighting; ```slot blocks render a page slot
          code: ({ node: _node, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            const language = match ? match[1] : '';

            if (language === 'slot') {
              return slots[String(children).trim()] ?? null;
            }

            return language ? (
              <div className="-mx-4 sm:mx-0 my-6 sm:rounded-xl overflow-x-auto border-y sm:border border-line">
                <SyntaxHighlighter
                  style={isDark ? oneDark : oneLight}
                  language={language}
                  PreTag="div"
                  customStyle={{
                    margin: 0,
                    padding: '1rem 1.25rem',
                    borderRadius: 0,
                    fontSize: '0.875rem',
                    lineHeight: 1.6,
                  }}
                  wrapLongLines={true}
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              </div>
            ) : (
              <code
                className="bg-gray-text/10 px-1.5 py-0.5 rounded text-[0.9em] font-mono text-main-text break-words"
                {...props}
              >
                {children}
              </code>
            );
          },

          pre: ({ node: _node, ...props }) => <div {...props} />,

          // Blockquotes
          blockquote: ({ node: _node, ...props }) => (
            <blockquote className="border-l-4 border-accent pl-4 italic text-gray-text my-6" {...props} />
          ),

          // Horizontal rule
          hr: ({ node: _node, ...props }) => <hr className="my-10 border-line" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownReader;
