import React from 'react';

// Both layouts follow the monitor's actual position in the existing pixel artwork.
// The exit is always at 50%, so it meets the technology hub at every breakpoint.
const desktopRoute = 'M705 0 V18 H680 L634 54 H546 L500 90 V128';
const mobileRoute = 'M440 0 V20 L500 48 V128';
const sideRoutes = [
  'M0 35 H100 L128 63 H300 L328 91 H382 L419 128',
  'M0 99 H68 L96 71 H222 L250 43 H420 L462 85 H500',
  'M1000 24 H906 L880 50 H810 L778 82 H686 L640 128',
  'M1000 94 H936 L908 66 H842 L816 40 H728',
  'M150 128 V112 L178 84 H278',
  'M850 128 V110 L822 82 H778',
];

function PixelChip({ x, y, w = 56 }) {
  return <g transform={`translate(${x} ${y})`} className="bridge-chip">
    <rect x="-3" y="2" width={w + 6} height="26" rx="1" className="chip-shadow" />
    <path d={`M8 -6v8m12-8v8m12-8v8m12-8v8M8 28v8m12-8v8m12-8v8m12-8v8`} className="chip-pins" />
    <rect width={w} height="28" className="chip-body" />
    <rect x="5" y="5" width={w - 10} height="18" className="chip-surface" />
    <path d="M12 12h4v4h-4zM20 12h4v4h-4zM28 12h4v4h-4z" className="chip-led" />
    <path d={`M${w - 12} 10h4v8h-4z`} className="chip-amber" />
  </g>;
}

function Signal({ path, className = '' }) {
  return <g className={className}>
    <path d={path} className="bridge-track-shadow" vectorEffect="non-scaling-stroke" />
    <path d={path} className="bridge-track" vectorEffect="non-scaling-stroke" />
    <path d={path} className="bridge-packet" pathLength="100" vectorEffect="non-scaling-stroke" />
  </g>;
}

export function CircuitBridge() {
  return <div className="circuit-bridge" aria-hidden="true">
    <svg className="bridge-art" viewBox="0 0 1000 128" preserveAspectRatio="none" focusable="false">
      <g className="bridge-etched">
        {sideRoutes.map((route, index) => <path key={route} className={'bridge-etched-track etched-' + index} d={route} vectorEffect="non-scaling-stroke" />)}
      </g>
      <g className="bridge-components">
        <PixelChip x={190} y={28} />
        <PixelChip x={800} y={76} />
        <g className="bridge-pads">
          {[60, 76, 92, 108].map(x => <rect key={x} x={x} y="101" width="8" height="16" />)}
          {[902, 918, 934, 950].map(x => <rect key={x} x={x} y="12" width="8" height="16" />)}
        </g>
        <g className="bridge-vias">
          <rect x="294" y="58" width="12" height="10" /><rect x="376" y="86" width="12" height="10" />
          <rect x="772" y="77" width="12" height="10" /><rect x="634" y="47" width="12" height="10" />
          <rect x="494" y="84" width="12" height="12" />
        </g>
      </g>
      <g className="bridge-route-desktop">
        <Signal path={desktopRoute} className="bridge-primary" />
        <rect x="690" y="0" width="30" height="9" className="bridge-port" />
      </g>
      <g className="bridge-route-mobile">
        <Signal path={mobileRoute} className="bridge-primary" />
        <rect x="421" y="0" width="38" height="9" className="bridge-port" />
      </g>
      <Signal path="M228 56 V70 H418 L448 100 H500" className="bridge-secondary" />
      <Signal path="M800 90 H710 L678 108 H548 L528 128" className="bridge-secondary bridge-secondary--right" />
      <rect x="491" y="117" width="18" height="11" className="bridge-exit" />
    </svg>
  </div>;
}
