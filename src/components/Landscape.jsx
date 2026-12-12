import { useMemo } from 'react';

const W = 320;
const H = 180;
const rnd = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// A hill drawn as 2px-wide steps, so it looks like pixel art
function hill(base, amp, freq, phase, color) {
  const cols = [];
  for (let x = 0; x < W; x += 2) {
    const y = Math.round(base + Math.sin(x / freq + phase) * amp + Math.sin(x / (freq / 2.7)) * (amp / 3));
    cols.push(<rect key={x} x={x} y={y} width="2" height={H - y} fill={color} />);
  }
  return cols;
}

const Cloud = ({ x, y }) => (
  <g>
    <rect x={x + 6} y={y} width="8" height="2" fill="#fff" />
    <rect x={x + 2} y={y + 2} width="18" height="3" fill="#fff" />
    <rect x={x} y={y + 5} width="22" height="2" fill="#fff" />
    <rect x={x + 2} y={y + 7} width="18" height="1" fill="#cfe9f7" />
  </g>
);

const Tree = ({ x, y }) => (
  <g>
    <rect x={x + 3} y={y + 8} width="2" height="6" fill="#7a4a22" />
    <rect x={x + 2} y={y} width="4" height="2" fill="#3f8f2f" />
    <rect x={x} y={y + 2} width="8" height="3" fill="#3f8f2f" />
    <rect x={x - 1} y={y + 5} width="10" height="4" fill="#357a28" />
    <rect x={x + 2} y={y + 2} width="2" height="2" fill="#5fb04a" />
  </g>
);

export default function Landscape() {
  // Grass tufts and flowers are placed with a fixed pseudo-random pattern
  const ground = useMemo(() => {
    const items = [];
    for (let i = 0; i < 150; i++) {
      const x = Math.floor(rnd(i) * W);
      const y = 153 + Math.floor(rnd(i + 500) * 27);
      items.push(<rect key={`t${i}`} x={x} y={y} width="2" height="1" fill={i % 3 ? '#4a9a38' : '#72c254'} />);
    }
    const colors = ['#f4a6c0', '#fff3a0', '#ffffff', '#f08a6b'];
    for (let i = 0; i < 14; i++) {
      const x = Math.floor(rnd(i + 900) * W);
      const y = 156 + Math.floor(rnd(i + 950) * 20);
      items.push(<rect key={`f${i}`} x={x} y={y} width="2" height="2" fill={colors[i % 4]} />);
    }
    return items;
  }, []);

  const posts = [];
  for (let x = 6; x < W; x += 16) {
    posts.push(<rect key={x} x={x} y="140" width="3" height="13" fill="#8b5a2b" />);
    posts.push(<rect key={`h${x}`} x={x} y="140" width="3" height="1" fill="#b07a40" />);
  }

  return (
    <svg
      className="fixed inset-0 -z-10 h-full w-full"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect width={W} height="45" fill="#6ec6f0" />
      <rect y="45" width={W} height="40" fill="#86d0f3" />
      <rect y="85" width={W} height="40" fill="#a3dcf6" />
      <rect y="125" width={W} height="55" fill="#bfe8f8" />
      <rect x="268" y="14" width="16" height="8" fill="#fff3a0" />
      <rect x="270" y="12" width="12" height="12" fill="#fff3a0" />
      <Cloud x={30} y={22} />
      <Cloud x={120} y={44} />
      <Cloud x={200} y={18} />
      <Cloud x={285} y={52} />
      {hill(120, 7, 28, 0, '#7fbf6a')}
      <Tree x={30} y={124} />
      <Tree x={252} y={121} />
      <Tree x={284} y={126} />
      {hill(134, 6, 20, 1, '#5fa846')}
      <rect y="150" width={W} height="30" fill="#58a642" />
      <rect y="150" width={W} height="2" fill="#6fbf52" />
      {ground}
      {posts}
      <rect y="143" width={W} height="2" fill="#a9743a" />
      <rect y="148" width={W} height="2" fill="#a9743a" />
    </svg>
  );
}
