import { Children, useRef, useState } from 'react';

/** Describes one tab; rendered by Tabs. */
export function Tab({ children }) {
  return children;
}

export default function Tabs({ children }) {
  const tabs = Children.toArray(children);
  const [active, setActive] = useState(tabs[0].props.id);
  const list = useRef(null);

  function handleKeyDown(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.props.id === active);
    const next = (index + step + tabs.length) % tabs.length;
    setActive(tabs[next].props.id);
    list.current.querySelectorAll('[role="tab"]')[next].focus();
  }

  return (
    <>
      <ul className="nav nav-tabs h4 bolder uppercase" role="tablist" ref={list}>
        {tabs.map(({ props: { id, label } }) => (
          <li key={id} role="presentation" className={id === active ? 'active' : undefined}>
            <a
              href={`#${id}`}
              id={`${id}-tab`}
              role="tab"
              aria-controls={id}
              aria-selected={id === active}
              tabIndex={id === active ? 0 : -1}
              onKeyDown={handleKeyDown}
              onClick={(event) => {
                event.preventDefault();
                setActive(id);
              }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      {/* All panels stay in the page so search engines can read them. */}
      <div className="tab-content">
        {tabs.map((tab) => (
          <div
            key={tab.props.id}
            id={tab.props.id}
            role="tabpanel"
            aria-labelledby={`${tab.props.id}-tab`}
            className={tab.props.id === active ? 'tab-pane active' : 'tab-pane'}
          >
            {tab}
          </div>
        ))}
      </div>
    </>
  );
}
