import React from 'react';
import Svg, { Circle, Line, Path, Polygon, Polyline, Rect } from 'react-native-svg';

/**
 * Lightweight vector SVG icon component matching `src/components/ui/Icon.jsx`
 * from the Sciqus web application.
 */
export function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 2 }) {
  const commonProps = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    fill: 'none',
  };

  const renderGlyph = () => {
    switch (name) {
      case 'menu':
        return (
          <>
            <Line x1="4" y1="6" x2="20" y2="6" {...commonProps} />
            <Line x1="4" y1="12" x2="20" y2="12" {...commonProps} />
            <Line x1="4" y1="18" x2="20" y2="18" {...commonProps} />
          </>
        );
      case 'close':
        return (
          <>
            <Line x1="18" y1="6" x2="6" y2="18" {...commonProps} />
            <Line x1="6" y1="6" x2="18" y2="18" {...commonProps} />
          </>
        );
      case 'image':
        return (
          <>
            <Rect x="3" y="3" width="18" height="18" rx="2" ry="2" {...commonProps} />
            <Circle cx="8.5" cy="8.5" r="1.5" {...commonProps} />
            <Polyline points="21 15 16 10 5 21" {...commonProps} />
          </>
        );
      case 'fileText':
        return (
          <>
            <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" {...commonProps} />
            <Polyline points="14 2 14 8 20 8" {...commonProps} />
            <Line x1="16" y1="13" x2="8" y2="13" {...commonProps} />
            <Line x1="16" y1="17" x2="8" y2="17" {...commonProps} />
          </>
        );
      case 'sliders':
        return (
          <>
            <Line x1="4" y1="21" x2="4" y2="14" {...commonProps} />
            <Line x1="4" y1="10" x2="4" y2="3" {...commonProps} />
            <Line x1="12" y1="21" x2="12" y2="12" {...commonProps} />
            <Line x1="12" y1="8" x2="12" y2="3" {...commonProps} />
            <Line x1="20" y1="21" x2="20" y2="16" {...commonProps} />
            <Line x1="20" y1="12" x2="20" y2="3" {...commonProps} />
            <Line x1="1" y1="14" x2="7" y2="14" {...commonProps} />
            <Line x1="9" y1="8" x2="15" y2="8" {...commonProps} />
            <Line x1="17" y1="16" x2="23" y2="16" {...commonProps} />
          </>
        );
      case 'layers':
        return (
          <>
            <Polygon points="12 2 2 7 12 12 22 7 12 2" {...commonProps} />
            <Polyline points="2 17 12 22 22 17" {...commonProps} />
            <Polyline points="2 12 12 17 22 12" {...commonProps} />
          </>
        );
      case 'mousePointer':
        return (
          <>
            <Path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" {...commonProps} />
            <Path d="M13 13l6 6" {...commonProps} />
          </>
        );
      case 'zap':
        return <Polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" {...commonProps} />;
      case 'chevronRight':
        return <Polyline points="9 18 15 12 9 6" {...commonProps} />;
      case 'chevronLeft':
        return <Polyline points="15 18 9 12 15 6" {...commonProps} />;
      case 'sparkles':
        return (
          <Path
            d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"
            {...commonProps}
          />
        );
      case 'play':
        return <Polygon points="6 4 20 12 6 20 6 4" {...commonProps} />;
      case 'pause':
        return (
          <>
            <Rect x="6" y="4" width="4" height="16" rx="1" {...commonProps} />
            <Rect x="14" y="4" width="4" height="16" rx="1" {...commonProps} />
          </>
        );
      case 'checkCircle':
        return (
          <>
            <Circle cx="12" cy="12" r="10" {...commonProps} />
            <Polyline points="9 12 11.5 14.5 15.5 9.5" {...commonProps} />
          </>
        );
      case 'arrowRight':
        return (
          <>
            <Line x1="5" y1="12" x2="19" y2="12" {...commonProps} />
            <Polyline points="12 5 19 12 12 19" {...commonProps} />
          </>
        );
      case 'mail':
        return (
          <>
            <Rect x="2" y="4" width="20" height="16" rx="2" {...commonProps} />
            <Polyline points="22 6 12 13 2 6" {...commonProps} />
          </>
        );
      case 'compass':
        return (
          <>
            <Circle cx="12" cy="12" r="10" {...commonProps} />
            <Polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" {...commonProps} />
          </>
        );
      case 'shieldCheck':
        return (
          <>
            <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" {...commonProps} />
            <Polyline points="9 12 11 14 15 10" {...commonProps} />
          </>
        );
      case 'mapPin':
        return (
          <>
            <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" {...commonProps} />
            <Circle cx="12" cy="10" r="3" {...commonProps} />
          </>
        );
      case 'clock':
        return (
          <>
            <Circle cx="12" cy="12" r="10" {...commonProps} />
            <Polyline points="12 6 12 12 16 14" {...commonProps} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden>
      {renderGlyph()}
    </Svg>
  );
}
