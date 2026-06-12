import React, { useState, useEffect } from 'react';
import { Text, Box } from 'ink';

export enum NaraState {
  IDLE = 'idle',
  THINKING = 'thinking',
  CODING = 'coding',
  SUCCESS = 'success',
  ERROR = 'error',
  READING = 'reading',
}

// Xiaomi Cat sprite — MI logo deconstructed into cat anatomy.
// M = ears (two arches), I = tail (vertical line), super-ellipse = face.
// Each frame is 7 lines tall, ~12 chars wide.

const IDLE_FRAMES = [
  // Frame 0: Rest
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ●    ● │ ',
    '  │    ω    │ ',
    '   ╲      ╱  ',
    '    ╰────╯│  ',
    '           │  ',
  ],
  // Frame 1: Look left
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │ ●     ● │ ',
    '  │    ω    │ ',
    '   ╲      ╱  ',
    '    ╰────╯ │ ',
    '           ╱  ',
  ],
  // Frame 2: Look right
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ●    ●  │ ',
    '  │    ω    │ ',
    '   ╲      ╱  ',
    '    ╰────╯   ',
    '   ╲         ',
  ],
  // Frame 3: Blink
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ─    ─ │ ',
    '  │    ω    │ ',
    '   ╲      ╱  ',
    '    ╰────╯│  ',
    '           │  ',
  ],
];

const THINKING_FRAMES = [
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ●    ● │ ',
    '  │   ∪    │ ',
    '   ╲      ╱  ',
    '    ╰────╯ ╱ ',
    '          ╱  ',
  ],
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ●    ● │ ',
    '  │    ∪   │ ',
    '   ╲      ╱  ',
    '    ╰────╯  ╲',
    '            ╲',
  ],
];

const SUCCESS_FRAMES = [
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ◠    ◠ │ ',
    '  │   ╰╯   │ ',
    '   ╲      ╱  ',
    '    ╰────╯│  ',
    '           │  ',
  ],
];

const ERROR_FRAMES = [
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ◉    ◉ │ ',
    '  │    ○   │ ',
    '   ╲      ╱  ',
    '    ╰────╯│  ',
    '           │  ',
  ],
];

const CODING_FRAMES = [
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ●    ● │ ',
    '  │    ω    │ ',
    '   ╲      ╱  ',
    '    ╰────╯│  ',
    '           │  ',
  ],
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │ ●     ● │ ',
    '  │    ω    │ ',
    '   ╲      ╱  ',
    '    ╰────╯ │ ',
    '           ╱  ',
  ],
];

const READING_FRAMES = [
  [
    '   ╱╲    ╱╲  ',
    '  ╱  ╲──╱  ╲ ',
    '  │  ─    ─ │ ',
    '  │    ω    │ ',
    '   ╲      ╱  ',
    '    ╰────╯│  ',
    '           │  ',
  ],
];

const STATE_FRAMES: Record<NaraState, string[][]> = {
  [NaraState.IDLE]: IDLE_FRAMES,
  [NaraState.THINKING]: THINKING_FRAMES,
  [NaraState.CODING]: CODING_FRAMES,
  [NaraState.SUCCESS]: SUCCESS_FRAMES,
  [NaraState.ERROR]: ERROR_FRAMES,
  [NaraState.READING]: READING_FRAMES,
};

const STATE_TICK_MS: Record<NaraState, number> = {
  [NaraState.IDLE]: 500,
  [NaraState.THINKING]: 400,
  [NaraState.CODING]: 300,
  [NaraState.SUCCESS]: 0, // static
  [NaraState.ERROR]: 0,   // static
  [NaraState.READING]: 0, // static
};

export function NaraAvatar({ state = NaraState.IDLE }: { state?: NaraState }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const tickMs = STATE_TICK_MS[state];
    if (tickMs === 0) {
      setFrame(0);
      return;
    }

    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % STATE_FRAMES[state].length);
    }, tickMs);

    return () => clearInterval(interval);
  }, [state]);

  const frames = STATE_FRAMES[state];
  const currentFrame = frames[frame % frames.length];

  return (
    <Box flexDirection="column">
      {currentFrame.map((line, i) => (
        <Text key={i} color="#FF6900">{line}</Text>
      ))}
    </Box>
  );
}

export function MimoWelcomeMessage({ userName }: { userName?: string }) {
  const greeting = userName ? `Hello, ${userName}!` : 'Hello!';
  return (
    <Box flexDirection="column" padding={1}>
      <NaraAvatar state={NaraState.IDLE} />
      <Text color="#FF6900" bold>
        {greeting} I'm MiMo, your coding assistant.
      </Text>
      <Text color="gray">Powered by Xiaomi AI</Text>
    </Box>
  );
}

export function NaraStatusLine({ state }: { state: NaraState }) {
  const statusText: Record<NaraState, string> = {
    [NaraState.IDLE]: 'Ready',
    [NaraState.THINKING]: 'Thinking...',
    [NaraState.CODING]: 'Working...',
    [NaraState.SUCCESS]: 'Done!',
    [NaraState.ERROR]: 'Something went wrong',
    [NaraState.READING]: 'Reading...',
  };
  const color: Record<NaraState, string> = {
    [NaraState.IDLE]: 'gray',
    [NaraState.THINKING]: '#FF6900',
    [NaraState.CODING]: '#FF6900',
    [NaraState.SUCCESS]: 'green',
    [NaraState.ERROR]: 'red',
    [NaraState.READING]: 'blue',
  };
  return <Text color={color[state]}>[{statusText[state]}]</Text>;
}
