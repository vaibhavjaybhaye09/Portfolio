"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { createPomRig, type PomViewModel } from "./pomEngine";

interface DeveloperCharacterProps {
  viewModel: PomViewModel;
  facingYaw: number;
  walkOffsetX: number;
  scale?: number;
  onCharacterClick?: () => void;
  onClipProgress?: (progress: number) => void;
}

export function DeveloperCharacter({
  viewModel,
  facingYaw,
  walkOffsetX,
  scale = 1.0,
  onCharacterClick,
  onClipProgress,
}: DeveloperCharacterProps) {
  const rig = useMemo(() => createPomRig(), []);
  const { camera } = useThree();
  const turntableRef = useRef(0);
  const progressReportRef = useRef(0);

  const shadowTex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
      grad.addColorStop(0, "rgba(36, 28, 21, 0.24)");
      grad.addColorStop(0.55, "rgba(36, 28, 21, 0.08)");
      grad.addColorStop(1, "rgba(36, 28, 21, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      rig.dispose();
      shadowTex.dispose();
    };
  }, [rig, shadowTex]);

  useFrame((state, delta) => {
    const rawDt = Math.min(0.05, delta);

    if (viewModel.orbit === 1) {
      turntableRef.current += rawDt * 0.55;
    } else {
      turntableRef.current = THREE.MathUtils.lerp(
        turntableRef.current,
        0,
        Math.min(1, rawDt * 5.0)
      );
    }

    const pointerOffset = state.pointer.x * 0.2;
    const extraYaw = facingYaw + pointerOffset + turntableRef.current;

    const loopedProgress = rig.update(
      rawDt,
      viewModel,
      camera,
      extraYaw,
      walkOffsetX
    );

    if (onClipProgress) {
      progressReportRef.current += rawDt;
      if (progressReportRef.current >= 0.05) {
        progressReportRef.current = 0;
        onClipProgress(loopedProgress);
      }
    }
  });

  return (
    <group position={[0, -0.82, 0]} scale={scale}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          onCharacterClick?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <primitive object={rig.root} />
        <primitive object={rig.xrayGroup} />
      </group>

      {/* Soft studio floor shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[walkOffsetX, 0.005, 0]}>
        <planeGeometry args={[1.9, 1.9]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}
