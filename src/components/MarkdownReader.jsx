import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import 'katex/dist/katex.min.css';
import './MarkdownReader.css';
import { getImageUrl } from '../utils/imageLoader';

/**
 * MarkdownReader Component
 * Renders markdown content with support for mathematical formulas, images, and code highlighting
 *
 * Features:
 * - Standard markdown (headings, lists, bold, italic, links, etc.)
 * - Inline math: $formula$
 * - Block math: $$formula$$
 * - Code blocks with syntax highlighting
 * - Image support with src/assets paths
 * - Theme-aware colors for math formulas
 * - Styled with existing theme
 */

const MarkdownReader = ({ filePath, content }) => {
  const [markdown, setMarkdown] = useState(content || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDark, setIsDark] = useState(false);

  // Detect theme changes
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkTheme();

    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (filePath && !content) {
      setLoading(true);
      fetch(filePath)
        .then(response => {
          if (!response.ok) {
            throw new Error('Failed to load markdown file');
          }
          return response.text();
        })
        .then(text => {
          setMarkdown(text);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [filePath, content]);

  if (loading) {
    return (
      <div className="flex justify-center w-full px-4">
        <div className="w-full max-w-2xl">
          <p className="text-lg text-gray-text">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center w-full px-4">
        <div className="w-full max-w-2xl">
          <p className="text-lg text-red-500">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center w-full px-3 sm:px-6 md:px-8">
      <div className="w-full max-w-2xl markdown-content">
        <ReactMarkdown
          remarkPlugins={[remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={{
            // Headings
            h1: ({ node, ...props }) => (
              <h1 className="text-xl sm:text-3xl md:text-4xl font-bold mt-3 sm:mt-4 mb-2 sm:mb-4 text-primary-text break-words" {...props} />
            ),
            h2: ({ node, ...props }) => (
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold mt-4 sm:mt-6 mb-2 sm:mb-4 text-primary-text break-words" {...props} />
            ),
            h3: ({ node, ...props }) => (
              <h3 className="text-base sm:text-xl md:text-2xl font-bold mt-3 sm:mt-5 mb-2 sm:mb-3 text-primary-text break-words" {...props} />
            ),
            h4: ({ node, ...props }) => (
              <h4 className="text-sm sm:text-lg md:text-xl font-bold mt-2 sm:mt-4 mb-2 text-primary-text break-words" {...props} />
            ),

            // Paragraphs
            p: ({ node, ...props }) => (
              <p className="text-sm sm:text-lg md:text-xl text-main-text mb-2 sm:mb-4 leading-relaxed break-words" {...props} />
            ),

            // Lists
            ul: ({ node, ...props }) => (
              <ul className="list-disc list-inside text-sm sm:text-lg md:text-xl text-main-text mb-2 sm:mb-4 space-y-1 pl-1" {...props} />
            ),
            ol: ({ node, ...props }) => (
              <ol className="list-decimal list-inside text-sm sm:text-lg md:text-xl text-main-text mb-2 sm:mb-4 space-y-1 pl-1" {...props} />
            ),
            li: ({ node, ...props }) => (
              <li className="ml-2 sm:ml-4 break-words" {...props} />
            ),

            // Inline formatting
            strong: ({ node, ...props }) => (
              <strong className="font-bold text-primary-text break-words" {...props} />
            ),
            em: ({ node, ...props }) => (
              <em className="italic break-words" {...props} />
            ),

            // Links
            a: ({ node, ...props }) => (
              <a className="text-primary-text underline hover:text-gray-text transition-colors break-words" {...props} />
            ),

            // Images
            img: ({ node, src, alt, ...props }) => {
              // Handle relative paths from src/assets
              let imageSrc = src;
              if (src && !src.startsWith('http') && !src.startsWith('/')) {
                // Load from src/assets using the image loader utility
                imageSrc = getImageUrl(src) || src;
              }
              return (
                <img
                  src={imageSrc}
                  alt={alt}
                  className="w-full max-w-xs sm:max-w-md md:max-w-lg h-auto rounded-md sm:rounded-lg my-2 sm:my-4 mx-auto shadow-md sm:shadow-lg block"
                  {...props}
                />
              );
            },

            // Code blocks with syntax highlighting
            code: ({ node, inline, className, children, ...props }) => {
              const match = /language-(\w+)/.exec(className || '');
              const language = match ? match[1] : '';

              return !inline && language ? (
                <div className="-mx-3 sm:mx-0 my-3 sm:my-4">
                  <SyntaxHighlighter
                    style={isDark ? oneDark : oneLight}
                    language={language}
                    PreTag="div"
                    className="text-xs sm:text-sm rounded-none sm:rounded-lg"
                    customStyle={{
                      margin: 0,
                      padding: '1rem 0.75rem',
                      borderRadius: '0',
                      fontSize: '0.75rem',
                    }}
                    wrapLongLines={true}
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                </div>
              ) : (
                <code className="bg-gray-text/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs sm:text-sm font-mono text-primary-text break-all" {...props}>
                  {children}
                </code>
              );
            },

            pre: ({ node, ...props }) => (
              <div {...props} />
            ),

            // Blockquotes
            blockquote: ({ node, ...props }) => (
              <blockquote className="border-l-2 sm:border-l-4 border-primary-text pl-3 sm:pl-4 italic text-gray-text my-2 sm:my-4 text-xs sm:text-base" {...props} />
            ),

            // Horizontal rule
            hr: ({ node, ...props }) => (
              <hr className="my-4 sm:my-8 border-gray-text/20" {...props} />
            ),
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownReader;
