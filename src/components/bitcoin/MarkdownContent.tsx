import React from 'react';
import { CheckCircle, XCircle, Star, TrendingDown, AlertCircle, Terminal } from 'lucide-react';

interface MarkdownContentProps {
  content: string;
}

const MarkdownContent: React.FC<MarkdownContentProps> = ({ content }) => {
  const parseContent = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let currentList: string[] = [];
    let currentCodeBlock: string[] = [];
    let inCodeBlock = false;
    let codeLanguage = '';

    const flushList = () => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="space-y-2 my-4">
            {currentList.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">•</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineText(item) }} />
              </li>
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    const flushCodeBlock = () => {
      if (currentCodeBlock.length > 0) {
        elements.push(
          <div key={`code-${elements.length}`} className="my-6 rounded-lg overflow-hidden border border-gray-700">
            {codeLanguage && (
              <div className="bg-gray-900 px-4 py-2 text-xs text-gray-400 border-b border-gray-700 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                {codeLanguage}
              </div>
            )}
            <pre className="bg-gray-900/50 p-4 overflow-x-auto">
              <code className="text-sm text-gray-300 font-mono">
                {currentCodeBlock.join('\n')}
              </code>
            </pre>
          </div>
        );
        currentCodeBlock = [];
        codeLanguage = '';
      }
    };

    const formatInlineText = (text: string): string => {
      return text
        // Bold
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
        // Inline code
        .replace(/`([^`]+)`/g, '<code class="px-2 py-0.5 bg-gray-900 text-orange-400 rounded text-sm font-mono">$1</code>')
        // Links
        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-orange-500 hover:text-orange-400 underline">$1</a>');
    };

    lines.forEach((line, index) => {
      // Code blocks
      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          flushCodeBlock();
          inCodeBlock = false;
        } else {
          flushList();
          inCodeBlock = true;
          codeLanguage = line.trim().substring(3);
        }
        return;
      }

      if (inCodeBlock) {
        currentCodeBlock.push(line);
        return;
      }

      // Headers
      if (line.startsWith('# ')) {
        flushList();
        elements.push(
          <h2 key={index} className="text-3xl font-bold text-white mt-8 mb-4 first:mt-0">
            {line.substring(2)}
          </h2>
        );
      } else if (line.startsWith('## ')) {
        flushList();
        elements.push(
          <h3 key={index} className="text-2xl font-bold text-white mt-8 mb-3 border-b border-gray-700 pb-2">
            {line.substring(3)}
          </h3>
        );
      } else if (line.startsWith('### ')) {
        flushList();
        elements.push(
          <h4 key={index} className="text-xl font-semibold text-white mt-6 mb-3">
            {line.substring(4)}
          </h4>
        );
      } else if (line.startsWith('#### ')) {
        flushList();
        elements.push(
          <h5 key={index} className="text-lg font-semibold text-orange-400 mt-4 mb-2">
            {line.substring(5)}
          </h5>
        );
      }
      // Special list items with icons
      else if (line.match(/^-\s*•\s*(.*)/)) {
        const content = line.match(/^-\s*•\s*(.*)/)?.[1] || '';
        currentList.push(content);
      } else if (line.match(/^-\s*✓\s*(.*)/)) {
        flushList();
        const content = line.match(/^-\s*✓\s*(.*)/)?.[1] || '';
        elements.push(
          <div key={index} className="flex items-start gap-3 my-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: formatInlineText(content) }} />
          </div>
        );
      } else if (line.match(/^-\s*×\s*(.*)/)) {
        flushList();
        const content = line.match(/^-\s*×\s*(.*)/)?.[1] || '';
        elements.push(
          <div key={index} className="flex items-start gap-3 my-2 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
            <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: formatInlineText(content) }} />
          </div>
        );
      } else if (line.match(/^-\s*Impact:\s*(.*)/)) {
        flushList();
        const content = line.match(/^-\s*Impact:\s*(.*)/)?.[1] || '';
        elements.push(
          <div key={index} className="flex items-start gap-3 my-2 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <Star className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: formatInlineText(content) }} />
          </div>
        );
      } else if (line.match(/^-\s*Result:\s*(.*)/)) {
        flushList();
        const content = line.match(/^-\s*Result:\s*(.*)/)?.[1] || '';
        elements.push(
          <div key={index} className="flex items-start gap-3 my-2 p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
            <TrendingDown className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: formatInlineText(content) }} />
          </div>
        );
      }
      // Regular list items
      else if (line.match(/^-\s+(.*)/)) {
        const content = line.match(/^-\s+(.*)/)?.[1] || '';
        currentList.push(content);
      } else if (line.match(/^\d+\.\s+(.*)/)) {
        flushList();
        const content = line.match(/^\d+\.\s+(.*)/)?.[1] || '';
        const number = line.match(/^(\d+)\./)?.[1] || '';
        elements.push(
          <div key={index} className="flex items-start gap-3 my-2">
            <span className="text-orange-500 font-semibold min-w-[24px]">{number}.</span>
            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: formatInlineText(content) }} />
          </div>
        );
      }
      // Blockquotes
      else if (line.startsWith('> ')) {
        flushList();
        elements.push(
          <blockquote key={index} className="border-l-4 border-orange-500 pl-4 py-2 my-4 italic text-gray-400 bg-gray-900/30">
            {line.substring(2)}
          </blockquote>
        );
      }
      // Horizontal rule
      else if (line.trim() === '---') {
        flushList();
        elements.push(
          <hr key={index} className="my-8 border-gray-700" />
        );
      }
      // Callout boxes
      else if (line.match(/^!\s+\*\*(.*?)\*\*:\s*(.*)/)) {
        flushList();
        const matches = line.match(/^!\s+\*\*(.*?)\*\*:\s*(.*)/);
        const title = matches?.[1] || '';
        const content = matches?.[2] || '';
        elements.push(
          <div key={index} className="my-4 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-orange-400 mb-1">{title}</div>
                <div className="text-gray-300" dangerouslySetInnerHTML={{ __html: formatInlineText(content) }} />
              </div>
            </div>
          </div>
        );
      }
      // Regular paragraphs
      else if (line.trim() !== '') {
        flushList();
        elements.push(
          <p key={index} className="text-gray-300 leading-relaxed my-3" dangerouslySetInnerHTML={{ __html: formatInlineText(line) }} />
        );
      }
      // Empty lines
      else if (line.trim() === '' && elements.length > 0) {
        flushList();
      }
    });

    flushList();
    flushCodeBlock();

    return elements;
  };

  return (
    <div className="lesson-content">
      {parseContent(content)}
    </div>
  );
};

export default MarkdownContent;
