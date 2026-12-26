import Galaxy from '../../@/components/Galaxy';
import { useColorModeValue } from '@/components/ui/color-mode';

const HomePage = () => {
  const isLightMode = useColorModeValue(true, false);
  return (
    <div style={{ width: '100%', height: '600px', position: 'relative' }}>
      <Galaxy
        density={1}
        glowIntensity={0.3}
        flareIntensity={1}
        starSpeed={0.5}
        mouseRepulsion
        clickWarp
        starColors={[]}
        hueShift={140}
        saturation={0}
        starSize={1}
        twinkleIntensity={0.3}
        speed={1}
        rotationSpeed={0.1}
        layers={4}
        direction="forward"
        repulsionStrength={2}
        mouseInteraction
        intro
        lightMode={isLightMode}
      />
    </div>
  )
}

export default HomePage