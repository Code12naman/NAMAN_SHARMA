import TiltedCard from './TiltedCard';
import ElectricBorder from './ElectricBorder';

export default function SkillCard({ category }) {
  return (
    <div className="h-[350px] w-full">
      <TiltedCard
        containerHeight="100%"
        containerWidth="100%"
        imageHeight="100%"
        imageWidth="100%"
        rotateAmplitude={12}
        scaleOnHover={1.05}
        displayOverlayContent={true}
        overlayContent={
          <div className="absolute inset-0 z-10 p-8 flex flex-col items-center justify-center text-center pointer-events-none">
            <h3 className="text-2xl font-black text-white mb-8 tracking-wide drop-shadow-md">
              {category.title}
            </h3>
            <div className="flex flex-wrap justify-center gap-2 mt-auto w-full">
              {category.skills.map((skill) => (
                <span 
                  key={skill}
                  className="px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest text-neutral-300 bg-black/80 shadow-inner 
                             transform transition-transform duration-300 pointer-events-auto border border-white/10 hover:scale-[1.15] hover:border-white/30 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        }
      >
        <ElectricBorder 
          color={category.colors[0]} 
          speed={0.4} 
          chaos={0.08} 
          borderRadius={24}
          className="h-full w-full"
        >
          <div className="h-full w-full bg-white/5 backdrop-blur-md rounded-[24px] relative overflow-hidden group border border-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[150px] bg-white/10 blur-[50px] rounded-t-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-0 pointer-events-none" />
          </div>
        </ElectricBorder>
      </TiltedCard>
    </div>
  );
}
