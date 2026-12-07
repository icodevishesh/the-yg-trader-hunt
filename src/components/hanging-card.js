import { HangingIdCard } from "@/components/lightswind/hanging-id-card"

export default function App() {
  return (
    <div className="flex items-center justify-center p-20">
      <HangingIdCard
        name="Traders Hunt"
        role="Phase 2"
        badgeId=""
        accentColor="#c6fb3d"
        ropeLength={50}
      />
    </div>
  );
}