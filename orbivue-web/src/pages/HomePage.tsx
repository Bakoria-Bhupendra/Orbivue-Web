import Plasma from '../../@/components/Plasma';

const HomePage = () => {
  return (
    <div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Plasma
    color="#053981"
    speed={1}
    direction="forward"
    scale={1}
    twist={1}
    softness={0.5}
    shine={1}
    mouseInteractive
    wave={1}
    brightness={1}
    grain={0.04}
    quality={0.75}
    fade={0}
    opacity={1}
    intro
    lightMode={false}
/>
</div>
  )
}

export default HomePage