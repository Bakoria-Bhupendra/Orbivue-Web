import GooeyNav from './GooeyNav';

const items = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' }
];

<GooeyNav
  items={items}
  initialActiveIndex={0}
  theme="dark"
  size="lg"
  frame
  particleCount={15}
  spread={56}
  animationTime={600}
  timeVariance={300}
  gooeyness={0.5}
  wobble={0.5}
  hoverEffect
  onChange={(index, item) => console.log(index, item.label)}
  colors={["#ff5a1f","#ff8a3a","#ffb020"]}
/>