import React from 'react';
import { Link } from 'react-router-dom';

const CSS = `
.lm-btn {
  position: relative;
  display: inline-block;
  cursor: pointer;
  outline: none;
  border: 0;
  vertical-align: middle;
  text-decoration: none;
  background: transparent;
  padding: 0;
  font-size: inherit;
  font-family: inherit;
  width: 12.5rem;
  height: auto;
}

.lm-btn .lm-circle {
  transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
  position: relative;
  display: block;
  margin: 0;
  width: 3rem;
  height: 3rem;
  background: #d97736;
  border-radius: 1.625rem;
}

.lm-btn.lm-dark .lm-circle {
  background: #3b2a26;
}

.lm-btn .lm-circle .lm-icon {
  transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto;
  background: #f6ecd9;
}

.lm-btn .lm-circle .lm-arrow {
  transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
  left: 0.625rem;
  width: 1.125rem;
  height: 0.125rem;
  background: none;
}

.lm-btn .lm-circle .lm-arrow::before {
  position: absolute;
  content: "";
  top: -0.29rem;
  right: 0.0625rem;
  width: 0.625rem;
  height: 0.625rem;
  border-top: 0.125rem solid #f6ecd9;
  border-right: 0.125rem solid #f6ecd9;
  transform: rotate(45deg);
}

.lm-btn .lm-text {
  transition: all 0.45s cubic-bezier(0.65, 0, 0.076, 1);
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 0.75rem 0;
  margin: 0 0 0 1.85rem;
  color: #f6ecd9;
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  line-height: 1.6;
  text-align: center;
  text-transform: uppercase;
}

.lm-btn.lm-dark .lm-text {
  color: #3b2a26;
}

.lm-btn:hover .lm-circle,
.lm-btn:focus-visible .lm-circle {
  width: 100%;
}

.lm-btn:hover .lm-circle .lm-arrow,
.lm-btn:focus-visible .lm-circle .lm-arrow {
  background: #f6ecd9;
  transform: translate(1rem, 0);
}

.lm-btn:hover .lm-text,
.lm-btn:focus-visible .lm-text {
  color: #f6ecd9;
}

@media (prefers-reduced-motion: reduce) {
  .lm-btn .lm-circle,
  .lm-btn .lm-circle .lm-icon,
  .lm-btn .lm-circle .lm-arrow,
  .lm-btn .lm-text {
    transition: none;
  }
}
`;

export default function LearnMoreButton({
  label = 'Learn More',
  variant = 'light',
  to,
  href,
  className = '',
  ...rest
}) {
  let Tag = 'button';
  const props = { ...rest };

  if (to) {
    Tag = Link;
    props.to = to;
  } else if (href) {
    Tag = 'a';
    props.href = href;
  } else {
    props.type = props.type || 'button';
  }

  return (
    <>
      <style>{CSS}</style>
      <Tag
        {...props}
        className={`lm-btn ${variant === 'dark' ? 'lm-dark' : ''} ${className}`}
      >
        <span className="lm-circle" aria-hidden="true">
          <span className="lm-icon lm-arrow" />
        </span>
        <span className="lm-text">{label}</span>
      </Tag>
    </>
  );
}
