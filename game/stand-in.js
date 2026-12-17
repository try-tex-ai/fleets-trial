const asked = new URLSearchParams(location.search);
const scene = asked.get('scene');
if (scene === 'other') throw new Error('this scene\nthrows');
let tick = 0;
let random = Number(asked.get('seed'));
const draw = () => {
  const c = document.querySelector('canvas').getContext('2d');
  c.fillStyle = '#123'; c.fillRect(0, 0, 1280, 720);
  c.fillStyle = '#5fe0a0'; c.font = '40px sans-serif';
  c.fillText(`${scene} ${tick} ${random} ${localStorage.getItem('left') ?? 'fresh'}`, 40, 80);
  c.fillRect(40 + tick, 400, 90, 90);
};
if (scene !== 'never-ready') window.fleets = { ready: true, tick: 0, advance(n) {
  if (asked.get('step') !== '1') throw new Error('not in step mode');
  for (let i = 0; i < n; i++) { tick++; random = (random * 48271) % 2147483647; }
  draw();
  localStorage.setItem('left', 'over');
  return (this.tick = tick);
} };
