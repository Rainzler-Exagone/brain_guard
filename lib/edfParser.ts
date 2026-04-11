import { Buffer } from 'buffer';

export interface EDFChannel {
  channelName: string;
  samples: number[];
}

export function parseEDF(buffer: Buffer): EDFChannel[] {
  if (buffer.length < 256) {
    throw new Error('File too small to be a valid EDF file.');
  }

  const getString = (start: number, length: number) => {
    return buffer.toString('ascii', start, start + length).trim();
  };

  const headerBytes = parseInt(getString(184, 8), 10);
  const numDataRecords = parseInt(getString(236, 8), 10);
  const numSignals = parseInt(getString(252, 4), 10);

  if (isNaN(numSignals) || numSignals <= 0) {
    throw new Error('Invalid number of signals.');
  }

  const channels: { name: string, numSamples: number, samples: number[] }[] = [];
  const offsetLabel = 256;
  const offsetNumSamples = 256 + numSignals * (16 + 80 + 8 + 8 + 8 + 8 + 8 + 80);

  let recordSizeInBytes = 0;
  for (let i = 0; i < numSignals; i++) {
    const name = getString(offsetLabel + i * 16, 16);
    const numSamples = parseInt(getString(offsetNumSamples + i * 8, 8), 10);
    recordSizeInBytes += numSamples * 2;
    channels.push({ name, numSamples, samples: [] });
  }

  if (recordSizeInBytes <= 0) {
    throw new Error('Invalid record size.');
  }

  let currentOffset = headerBytes;
  // Limit parsing for mobile performance
  const recordsToParse = numDataRecords > 0 ? Math.min(numDataRecords, 1000) : 1000;

  for (let r = 0; r < recordsToParse; r++) {
    if (currentOffset + recordSizeInBytes > buffer.length) break;

    let byteOffset = currentOffset;
    for (let c = 0; c < numSignals; c++) {
      const ch = channels[c];
      for (let s = 0; s < ch.numSamples; s++) {
        const val = buffer.readInt16LE(byteOffset);
        ch.samples.push(val / 100);
        byteOffset += 2;
      }
    }
    
    currentOffset += recordSizeInBytes;
  }

  return channels.map((ch, idx) => ({
    channelName: ch.name || `Channel ${idx + 1}`,
    samples: ch.samples
  }));
}
