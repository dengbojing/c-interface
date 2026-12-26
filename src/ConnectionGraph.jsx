import React, { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import interfaceMark from './interface-mark.svg';

const paths = ['M50 0 V26 H16.667 V100', 'M50 0 V100', 'M50 0 V26 H83.333 V100'];

export function ConnectionGraph({ t, PixelIcon }) {
  const [selected, setSelected] = useState(0);
  const icons = ['code', 'data', 'integrate'];
  return (
    <div className="connection-layout">
      <div className="circuit-board">
        <div className="circuit-hub">
          <img src={interfaceMark} alt="" width="40" height="40" />
          <span className="mono">Interface</span>
        </div>
        <svg className="circuit-traces" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {paths.map((path, index) => <g key={path} className={selected === index ? 'trace is-live' : 'trace'}>
            <path className="trace-base" d={path} vectorEffect="non-scaling-stroke" />
            <path className="trace-signal" d={path} pathLength="100" vectorEffect="non-scaling-stroke" />
          </g>)}
        </svg>
        <div className="circuit-nodes">
          {t.directions.map(([title], index) => (
            <Button key={icons[index]} className={'circuit-node' + (selected === index ? ' is-selected' : '')}
              label={title} aria-pressed={selected === index} aria-controls={`direction-${index}`}
              onClick={() => setSelected(index)} variant="secondary" size="lg">
              <span className="circuit-node-content"><PixelIcon name={icons[index]} /><span>{title}</span></span>
            </Button>
          ))}
        </div>
      </div>
      <div className="circuit-details" aria-live="polite">
        <p className="circuit-caption mono">{t.connection.caption}</p>
        {t.directions.map(([title, description], index) => {
          const detail = t.connection.details[index];
          return (
            <article id={`direction-${index}`} className={'circuit-detail' + (selected === index ? ' is-selected' : '')} key={icons[index]}>
              <div className="direction-overview">
                <span className="circuit-index mono">0{index + 1} / 03</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="direction-intro">{detail.intro}</p>
                <figure className="direction-flow">
                  <figcaption className="mono">{t.connection.flow}</figcaption>
                  <ol>
                    {detail.flow.map((step, stepIndex) => (
                      <li key={step}>
                        <span className="flow-chip"><PixelIcon name={['list', icons[index], 'check'][stepIndex]} /></span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </figure>
              </div>
              <div className="direction-capabilities">
                <h4>{t.connection.capabilities}</h4>
                <ul>
                  {detail.capabilities.map(([name, summary], capabilityIndex) => (
                    <li key={name}>
                      <span className="capability-number mono" aria-hidden="true">0{capabilityIndex + 1}</span>
                      <div><strong>{name}</strong><p>{summary}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
