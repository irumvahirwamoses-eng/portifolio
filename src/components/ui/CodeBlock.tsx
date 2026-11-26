import { Check, Copy } from 'lucide-react';
import { Highlight, type PrismTheme } from 'prism-react-renderer';
import { useCopy } from '@/hooks/useCopy';
import { cn } from '@/lib/utils';

export const codeTheme: PrismTheme = {
  plain: { color: '#F5F5F5', backgroundColor: 'transparent' },
  styles: [
    { types: ['comment', 'prolog', 'cdata'], style: { color: '#7B8494', fontStyle: 'italic' } },
    { types: ['punctuation'], style: { color: '#AAB1BF' } },
    { types: ['keyword', 'operator', 'important'], style: { color: '#C5F467' } },
    { types: ['function', 'class-name', 'maybe-class-name'], style: { color: '#8FD3FF' } },
    { types: ['string', 'char', 'attr-value'], style: { color: '#FFC98B' } },
    { types: ['number', 'boolean', 'constant'], style: { color: '#C4A8FF' } },
    { types: ['tag', 'selector'], style: { color: '#FF9FB8' } },
    { types: ['property', 'attr-name'], style: { color: '#7FE7C4' } },
    { types: ['variable', 'parameter'], style: { color: '#F5F5F5' } },
  ],
};

interface CodeBlockProps {
  code: string;
  language: string;
  caption?: string;
  className?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({ code, language, caption, className, showLineNumbers = true }: CodeBlockProps) {
  const { copy, copied } = useCopy();
  const trimmed = code.trim();

  return (
    <figure className={cn('code-block', className)}>
      <div className="code-block__bar">
        <div className="code-block__meta">
          <span className="code-block__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="code-block__language">{language}</span>
        </div>
        <button type="button" onClick={() => copy(trimmed, 'Code copied')} aria-label="Copy code">
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <Highlight code={trimmed} language={language} theme={codeTheme}>
        {({ className: highlightClass, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={cn(highlightClass, 'code-block__pre')} style={style}>
            <code>
              {tokens.map((line, lineIndex) => (
                <span key={lineIndex} {...getLineProps({ line })} className="code-block__line">
                  {showLineNumbers && <span className="code-block__line-number">{lineIndex + 1}</span>}
                  <span className="code-block__line-content">
                    {line.map((token, tokenIndex) => (
                      <span key={tokenIndex} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </span>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
