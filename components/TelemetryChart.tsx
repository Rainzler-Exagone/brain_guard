import React, { useMemo } from 'react';
import { View, Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useEEGStore } from '../lib/store';

const { width } = Dimensions.get('window');
const HEIGHT = 200;

export function TelemetryChart() {
  const data = useEEGStore((state) => state.data);
  const sensitivity = useEEGStore((state) => state.sensitivity);

  const path = useMemo(() => {
    if (data.length < 2) return '';

    const xStep = width / 400; // Fixed interval based on our 400-point buffer size
    
    // In medical/hospital equipment, the chart does not dynamically auto-scale vertically (which causes bouncy stock-market looks).
    // Instead, the middle of the screen is the fixed 0-voltage reference axis (axe de repère).
    
    // Sensibility scaling follows the global state setting.
    // The Y coordinate calculates offset dynamically from the perfect vertical center.
    const getY = (val: number) => {
       return (HEIGHT / 2) - (val * sensitivity); // Invert (-) so positive spikes go upward
    };

    let d = `M 0 ${getY(data[0].value)}`;

    data.forEach((point, index) => {
      const x = index * xStep;
      d += ` L ${x} ${getY(point.value)}`;
    });

    return d;
  }, [data, sensitivity]);

  return (
    <View style={{ height: HEIGHT, width: '100%', borderRadius: 12, overflow: 'hidden'}} className="bg-gray-800">
      <Svg style={{ flex: 1 }}>
        {path ? (
          <Path
            d={path}
            stroke="#00E5FF"
            strokeWidth={2}
            fill="none"
          />
        ) : null}
      </Svg>
    </View>
  );
}
