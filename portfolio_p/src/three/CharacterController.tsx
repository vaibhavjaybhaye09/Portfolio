"use client";

import React, { Component, Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { DeveloperCharacter } from "./DeveloperCharacter";
import type { PomViewModel } from "./pomEngine";

export type PixelMode = "8bit" | "16bit" | "hd";

interface CharacterControllerProps {
  viewModel: PomViewModel;
  facingYaw: number;
  walkOffsetX: number;
  scale?: number;
  interactiveOrbit?: boolean;
  active?: boolean;
  pixelMode?: PixelMode;
  onCharacterClick?: () => void;
  onClipProgress?: (progress: number) => void;
  className?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[#F3E8FF] p-4 text-center text-xs font-medium text-[#241C15]">
          <span className="mb-1 text-lg font-bold text-[#7C3AED]">Pom 3D</span>
          <span>pom_v7.riv guide ready (WebGL fallback mode)</span>
        </div>
      );
    }
    return this.props.children;
  }
}

function getDprForMode(mode: PixelMode): number | [number, number] {
  if (mode === "8bit") return 0.2;
  if (mode === "16bit") return 0.34;
  return [1, 1.5];
}

function PixelResolutionSync({ mode }: { mode: PixelMode }) {
  const setDpr = useThree((state) => state.setDpr);

  useEffect(() => {
    setDpr(getDprForMode(mode));
  }, [mode, setDpr]);

  return null;
}

export function CharacterController({
  viewModel,
  facingYaw,
  walkOffsetX,
  scale = 1.0,
  interactiveOrbit = true,
  active = true,
  pixelMode = "hd",
  onCharacterClick,
  onClipProgress,
  className = "h-full w-full",
}: CharacterControllerProps) {
  const isPixelated = pixelMode !== "hd";

  return (
    <div className={className}>
      <CanvasErrorBoundary>
        <Canvas
          frameloop={active ? "always" : "never"}
          dpr={getDprForMode(pixelMode)}
          camera={{ position: [0, 0.28, 5.1], fov: 38 }}
          style={isPixelated ? { imageRendering: "pixelated" } : undefined}
          gl={{
            alpha: true,
            antialias: !isPixelated,
            powerPreference: "high-performance",
          }}
        >
          <PixelResolutionSync mode={pixelMode} />

          <hemisphereLight args={["#FFFFFF", "#E5E7EB", 1.1]} />
          <ambientLight intensity={0.45} color="#FFFFFF" />
          <directionalLight position={[2.8, 4.6, 3.4]} intensity={1.35} color="#FFFDF8" />
          <directionalLight position={[-3.0, 2.8, -3.2]} intensity={0.85} color="#E0E7FF" />

          <Suspense fallback={null}>
            <DeveloperCharacter
              viewModel={viewModel}
              facingYaw={facingYaw}
              walkOffsetX={walkOffsetX}
              scale={scale}
              onCharacterClick={onCharacterClick}
              onClipProgress={onClipProgress}
            />
          </Suspense>

          {interactiveOrbit && (
            <OrbitControls
              target={[0, 0.05, 0]}
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.08}
              minPolarAngle={Math.PI / 2.5}
              maxPolarAngle={Math.PI / 1.85}
              minAzimuthAngle={-0.85}
              maxAzimuthAngle={0.85}
            />
          )}
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
