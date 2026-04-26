import React, { Suspense, useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Dna, ArrowRightLeft, Split, Pause, Play, RotateCcw } from 'lucide-react';

interface CellProcessesProps {
  onBack: () => void;
}

type ProcessId = 'synthesis' | 'transport' | 'division';

interface ProcessDef {
  id: ProcessId;
  title: string;
  short: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  steps: { label: string; detail: string }[];
}

const PROCESSES: ProcessDef[] = [
  {
    id: 'synthesis',
    title: 'Protein Synthesis',
    short: 'DNA → mRNA → Protein',
    icon: Dna,
    color: 'text-brand-cyan',
    bgColor: 'bg-brand-cyan/10',
    steps: [
      {
        label: '1. Transcription',
        detail:
          'Inside the nucleus, DNA is read by RNA polymerase to produce a complementary messenger RNA (mRNA) strand.',
      },
      {
        label: '2. Export',
        detail:
          'The mRNA exits through a nuclear pore and travels into the cytoplasm where ribosomes are waiting.',
      },
      {
        label: '3. Translation',
        detail:
          'A ribosome clamps the mRNA. tRNAs bring amino acids matching each codon (3-letter code).',
      },
      {
        label: '4. Polypeptide growth',
        detail:
          'Amino acids are linked into a growing polypeptide chain that folds into a functional protein.',
      },
    ],
  },
  {
    id: 'transport',
    title: 'Transport Across Membrane',
    short: 'Diffusion · Channels · Active pumps',
    icon: ArrowRightLeft,
    color: 'text-green-400',
    bgColor: 'bg-green-400/10',
    steps: [
      {
        label: 'Phospholipid bilayer',
        detail:
          'The membrane is a double layer of phospholipids — hydrophilic heads (orange) facing the water, hydrophobic tails (grey) tucked inside.',
      },
      {
        label: 'Passive diffusion',
        detail:
          'Small non-polar molecules (O₂, CO₂) slip directly between the lipids — high → low concentration, no energy needed.',
      },
      {
        label: 'Facilitated diffusion',
        detail:
          'Polar molecules and ions cross through channel proteins down their gradient.',
      },
      {
        label: 'Active transport',
        detail:
          'Protein pumps use ATP energy to push molecules against their gradient (low → high).',
      },
    ],
  },
  {
    id: 'division',
    title: 'Cell Division (Mitosis)',
    short: 'Prophase → Metaphase → Anaphase → Telophase',
    icon: Split,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    steps: [
      {
        label: 'Prophase',
        detail:
          'Chromatin condenses into visible X-shaped chromosomes; the nuclear envelope dissolves; centrosomes move to opposite poles and grow spindle fibres.',
      },
      {
        label: 'Metaphase',
        detail:
          'Chromosomes line up along the metaphase plate (the cell equator), each attached to spindle fibres from both poles.',
      },
      {
        label: 'Anaphase',
        detail:
          'Sister chromatids are pulled apart toward opposite poles by shortening spindle fibres.',
      },
      {
        label: 'Telophase & Cytokinesis',
        detail:
          'New nuclear envelopes form around each set of chromosomes; the cell pinches in two, producing two genetically identical daughter cells.',
      },
    ],
  },
];

/* ============================================================
   PROTEIN SYNTHESIS
   ============================================================ */

function ProteinSynthesisScene({
  playing,
  resetKey,
  onPhase,
}: {
  playing: boolean;
  resetKey: number;
  onPhase: (i: number) => void;
}) {
  const tRef = useRef(0);

  // mRNA strand path (gentle wave)
  const mRNAPath = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = -4 + (i / 80) * 8;
      const y = -0.4 + Math.sin(i * 0.4) * 0.05;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.3);
  }, []);

  // mRNA "codon" beads
  const codons = useMemo(() => {
    const arr: { pos: THREE.Vector3; color: string }[] = [];
    const colors = ['#00f2ff', '#7c5fff', '#ff6b6b', '#ffd166'];
    for (let i = 0; i < 18; i++) {
      const t = i / 17;
      const p = mRNAPath.getPoint(t);
      arr.push({ pos: p, color: colors[i % colors.length] });
    }
    return arr;
  }, [mRNAPath]);

  // Refs to dynamic objects
  const mRNARef = useRef<THREE.Group>(null);
  const ribosomeRef = useRef<THREE.Group>(null);
  const polypeptideRef = useRef<THREE.Group>(null);
  const tRNARef = useRef<THREE.Group>(null);

  // Reset on key change
  useEffect(() => {
    tRef.current = 0;
  }, [resetKey]);

  useFrame((_, delta) => {
    if (playing) tRef.current += delta * 0.18;
    const t = tRef.current % 1;

    // Phases:
    // 0 - 0.25 : transcription (mRNA "leaves" nucleus)
    // 0.25 - 0.45 : export (mRNA travels to ribosome)
    // 0.45 - 1.0 : translation (ribosome moves along mRNA, polypeptide grows)
    let phase = 0;
    if (t < 0.25) phase = 0;
    else if (t < 0.45) phase = 1;
    else if (t < 0.85) phase = 2;
    else phase = 3;
    onPhase(phase);

    // mRNA position — starts in nucleus (left), moves out to centre
    if (mRNARef.current) {
      let progress = 0;
      if (t < 0.45) progress = t / 0.45;
      else progress = 1;
      const startX = -7;
      const endX = 0;
      mRNARef.current.position.x = startX + (endX - startX) * easeInOut(progress);
      mRNARef.current.position.y = 0.5 - 0.5 * easeInOut(progress);
      const opacity = Math.min(1, t / 0.1);
      mRNARef.current.traverse((o) => {
        const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (m && 'opacity' in m) {
          m.transparent = true;
          m.opacity = opacity;
        }
      });
    }

    // Ribosome — slides along mRNA during translation
    if (ribosomeRef.current) {
      const visible = t > 0.4;
      ribosomeRef.current.visible = visible;
      if (visible) {
        const localT = Math.min(1, Math.max(0, (t - 0.45) / 0.5));
        const point = mRNAPath.getPoint(localT);
        ribosomeRef.current.position.set(point.x, point.y + 0.4, 0);
      }
    }

    // Polypeptide chain — beads appear as ribosome progresses
    if (polypeptideRef.current) {
      const visible = t > 0.5;
      polypeptideRef.current.visible = visible;
      if (visible) {
        const localT = Math.min(1, Math.max(0, (t - 0.45) / 0.5));
        const beads = polypeptideRef.current.children;
        for (let i = 0; i < beads.length; i++) {
          const beadT = i / beads.length;
          const show = beadT < localT;
          beads[i].visible = show;
          if (show) {
            // Curl chain upward as it grows
            const ribosomeP = mRNAPath.getPoint(localT);
            const offset = (localT - beadT) * 8;
            const curl = offset * 0.45;
            beads[i].position.set(
              ribosomeP.x - Math.sin(curl) * 0.8,
              ribosomeP.y + 1.2 + Math.cos(curl) * 0.8 + offset * 0.05,
              Math.sin(curl * 0.7) * 0.4
            );
          }
        }
      }
    }

    // tRNA — comes in from above when ribosome translates
    if (tRNARef.current) {
      const visible = t > 0.45 && t < 0.95;
      tRNARef.current.visible = visible;
      if (visible) {
        const localT = Math.min(1, Math.max(0, (t - 0.45) / 0.5));
        const point = mRNAPath.getPoint(localT);
        const cycle = (t * 20) % 1;
        tRNARef.current.position.set(
          point.x + 0.4 - cycle * 0.4,
          point.y + 1.5 - easeInOut(cycle) * 1.0,
          0.3
        );
        (tRNARef.current.children[0] as THREE.Mesh).scale.setScalar(
          0.7 + Math.sin(cycle * Math.PI) * 0.3
        );
      }
    }
  });

  return (
    <group>
      {/* Nucleus on the left */}
      <group position={[-7, 0.5, 0]}>
        <mesh>
          <sphereGeometry args={[1.6, 48, 48]} />
          <meshPhysicalMaterial
            color="#7c5fff"
            transparent
            opacity={0.25}
            roughness={0.3}
            clearcoat={0.6}
            transmission={0.5}
            thickness={0.5}
          />
        </mesh>
        {/* DNA double helix inside nucleus */}
        <DNAHelix />
        {/* Nuclear pore on the right edge */}
        <mesh position={[1.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.18, 0.07, 12, 24]} />
          <meshStandardMaterial
            color="#00f2ff"
            emissive="#00f2ff"
            emissiveIntensity={0.6}
          />
        </mesh>
        <Html position={[0, -2.0, 0]} center distanceFactor={10}>
          <div className="text-[10px] text-white/60 font-display whitespace-nowrap pointer-events-none">
            NUCLEUS (DNA)
          </div>
        </Html>
      </group>

      {/* mRNA strand */}
      <group ref={mRNARef}>
        <mesh>
          <tubeGeometry args={[mRNAPath, 200, 0.05, 8, false]} />
          <meshStandardMaterial
            color="#00f2ff"
            emissive="#00f2ff"
            emissiveIntensity={0.4}
          />
        </mesh>
        {codons.map((c, i) => (
          <mesh key={i} position={c.pos}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial
              color={c.color}
              emissive={c.color}
              emissiveIntensity={0.4}
            />
          </mesh>
        ))}
        <Html position={[0, -0.9, 0]} center distanceFactor={10}>
          <div className="text-[10px] text-brand-cyan font-display whitespace-nowrap pointer-events-none">
            mRNA
          </div>
        </Html>
      </group>

      {/* Ribosome — small + large subunit clamp */}
      <group ref={ribosomeRef} visible={false}>
        {/* Large subunit (top) */}
        <mesh position={[0, 0.25, 0]}>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshPhysicalMaterial color="#ffa94d" roughness={0.4} clearcoat={0.6} />
        </mesh>
        {/* Small subunit (bottom) */}
        <mesh position={[0, -0.25, 0]}>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshPhysicalMaterial color="#ffd166" roughness={0.4} clearcoat={0.6} />
        </mesh>
        <Html position={[0, 0.85, 0]} center distanceFactor={10}>
          <div className="text-[10px] text-orange-300 font-display whitespace-nowrap pointer-events-none">
            RIBOSOME
          </div>
        </Html>
      </group>

      {/* tRNA — L-shape (cylinder + small head with amino acid) */}
      <group ref={tRNARef} visible={false}>
        <mesh>
          <coneGeometry args={[0.18, 0.6, 12]} />
          <meshStandardMaterial
            color="#a06cff"
            emissive="#5b2eb3"
            emissiveIntensity={0.3}
          />
        </mesh>
        {/* Amino acid bead at tip */}
        <mesh position={[0, 0.45, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial
            color="#ff6b6b"
            emissive="#ff6b6b"
            emissiveIntensity={0.4}
          />
        </mesh>
      </group>

      {/* Growing polypeptide chain */}
      <group ref={polypeptideRef} visible={false}>
        {Array.from({ length: 18 }).map((_, i) => {
          const colors = ['#ff6b6b', '#ffd166', '#06d6a0', '#118ab2', '#ef476f', '#a06cff'];
          return (
            <mesh key={i}>
              <sphereGeometry args={[0.16, 16, 16]} />
              <meshStandardMaterial
                color={colors[i % colors.length]}
                emissive={colors[i % colors.length]}
                emissiveIntensity={0.3}
                roughness={0.4}
              />
            </mesh>
          );
        })}
      </group>

      {/* Floor grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
    </group>
  );
}

function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (groupRef.current) groupRef.current.rotation.y += dt * 0.5;
  });
  const helix = useMemo(() => {
    const pairs: { a: THREE.Vector3; b: THREE.Vector3; color: string }[] = [];
    for (let i = 0; i < 24; i++) {
      const t = (i / 23) * Math.PI * 4;
      const y = (i / 23) * 2.4 - 1.2;
      const r = 0.55;
      pairs.push({
        a: new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r),
        b: new THREE.Vector3(Math.cos(t + Math.PI) * r, y, Math.sin(t + Math.PI) * r),
        color: i % 2 === 0 ? '#00f2ff' : '#ff6b6b',
      });
    }
    return pairs;
  }, []);
  return (
    <group ref={groupRef}>
      {helix.map((p, i) => {
        const mid = new THREE.Vector3().addVectors(p.a, p.b).multiplyScalar(0.5);
        const dir = new THREE.Vector3().subVectors(p.b, p.a);
        const len = dir.length();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir.clone().normalize()
        );
        return (
          <group key={i}>
            <mesh position={p.a}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={0.4} />
            </mesh>
            <mesh position={p.b}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#ff6b6b" emissive="#ff6b6b" emissiveIntensity={0.4} />
            </mesh>
            <mesh position={mid} quaternion={quat}>
              <cylinderGeometry args={[0.018, 0.018, len, 8]} />
              <meshStandardMaterial color={p.color} transparent opacity={0.7} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ============================================================
   MEMBRANE TRANSPORT
   ============================================================ */

function MembraneTransportScene({
  playing,
  resetKey,
  onPhase,
}: {
  playing: boolean;
  resetKey: number;
  onPhase: (i: number) => void;
}) {
  const tRef = useRef(0);

  // Build phospholipid bilayer
  const lipidPositions = useMemo(() => {
    const arr: { x: number; layer: 'top' | 'bottom' }[] = [];
    for (let i = 0; i < 22; i++) {
      const x = -5.5 + (i / 21) * 11;
      arr.push({ x, layer: 'top' });
      arr.push({ x, layer: 'bottom' });
    }
    return arr;
  }, []);

  // Free particles bouncing around — assigned roles
  const particles = useMemo(() => {
    const arr: {
      mode: 'passive' | 'channel' | 'pump';
      colorHead: string;
      size: number;
      seed: number;
      offset: number;
    }[] = [];
    // 4 passive small molecules (O2/CO2)
    for (let i = 0; i < 4; i++)
      arr.push({
        mode: 'passive',
        colorHead: '#06d6a0',
        size: 0.13,
        seed: Math.random() * 100,
        offset: i / 4,
      });
    // 3 channel-going molecules
    for (let i = 0; i < 3; i++)
      arr.push({
        mode: 'channel',
        colorHead: '#00f2ff',
        size: 0.16,
        seed: Math.random() * 100,
        offset: i / 3,
      });
    // 2 pump-going molecules
    for (let i = 0; i < 2; i++)
      arr.push({
        mode: 'pump',
        colorHead: '#ef476f',
        size: 0.18,
        seed: Math.random() * 100,
        offset: i / 2,
      });
    return arr;
  }, []);

  const particleRefs = useRef<(THREE.Group | null)[]>([]);

  useEffect(() => {
    tRef.current = 0;
  }, [resetKey]);

  useFrame((_, delta) => {
    if (playing) tRef.current += delta * 0.4;
    const t = tRef.current;

    // Cycle phases: 0-passive, 1-channel, 2-pump, 3-loop
    const phase = Math.floor((t * 0.3) % 4);
    onPhase(Math.min(3, phase));

    // Animate particles
    particles.forEach((p, i) => {
      const ref = particleRefs.current[i];
      if (!ref) return;
      const cycle = ((t * 0.5 + p.offset) % 1);
      const seed = p.seed;

      if (p.mode === 'passive') {
        // Diffuse anywhere; cross between lipids slowly
        const angle = t * 0.4 + seed;
        const x = Math.sin(angle) * 4 + Math.cos(angle * 0.7) * 1;
        // y oscillates and crosses membrane (y=0)
        const y = Math.sin(t * 0.6 + seed) * 2.2;
        const z = Math.sin(angle * 0.5 + seed) * 0.6;
        ref.position.set(x, y, z);
      } else if (p.mode === 'channel') {
        // Move toward channel at x = -2, then through, then drift
        const channelX = -2;
        if (cycle < 0.4) {
          // approach from above
          const sub = cycle / 0.4;
          ref.position.set(
            channelX + (Math.sin(seed) * 1.5) * (1 - sub),
            2.5 - sub * 2.5,
            Math.cos(seed) * 0.3 * (1 - sub)
          );
        } else if (cycle < 0.6) {
          // pass through
          const sub = (cycle - 0.4) / 0.2;
          ref.position.set(channelX, sub * -1 + 0.0, 0);
          ref.position.y = 0 - sub * 1.0;
        } else {
          // drift away below
          const sub = (cycle - 0.6) / 0.4;
          ref.position.set(
            channelX + Math.sin(seed * 2) * sub * 2.5,
            -1 - sub * 1.8,
            Math.cos(seed * 2) * sub * 0.6
          );
        }
      } else if (p.mode === 'pump') {
        // Active transport: pumped from below to above against gradient
        const pumpX = 2;
        if (cycle < 0.3) {
          // approach from below
          const sub = cycle / 0.3;
          ref.position.set(
            pumpX + (Math.sin(seed) * 1.2) * (1 - sub),
            -2.5 + sub * 2.0,
            Math.cos(seed) * 0.3 * (1 - sub)
          );
        } else if (cycle < 0.55) {
          // sit in pump (energy used)
          ref.position.set(pumpX, -0.3, 0);
        } else if (cycle < 0.7) {
          // pumped up through
          const sub = (cycle - 0.55) / 0.15;
          ref.position.set(pumpX, -0.3 + sub * 1.3, 0);
        } else {
          // drift away above
          const sub = (cycle - 0.7) / 0.3;
          ref.position.set(
            pumpX + Math.sin(seed * 2) * sub * 2.5,
            1.0 + sub * 1.8,
            Math.cos(seed * 2) * sub * 0.6
          );
        }
      }
    });
  });

  return (
    <group>
      {/* Phospholipid bilayer */}
      {lipidPositions.map((l, i) => {
        const yHead = l.layer === 'top' ? 0.55 : -0.55;
        const yTail = l.layer === 'top' ? 0.15 : -0.15;
        return (
          <group key={i} position={[l.x, 0, 0]}>
            {/* Head */}
            <mesh position={[0, yHead, 0]}>
              <sphereGeometry args={[0.18, 20, 20]} />
              <meshPhysicalMaterial
                color="#ffa94d"
                emissive="#ff6b00"
                emissiveIntensity={0.2}
                roughness={0.3}
                clearcoat={0.7}
              />
            </mesh>
            {/* Tail 1 */}
            <mesh position={[-0.06, yTail * 0.7, 0]} rotation={[0, 0, 0.05]}>
              <cylinderGeometry args={[0.025, 0.025, 0.5, 6]} />
              <meshStandardMaterial color="#555" roughness={0.6} />
            </mesh>
            {/* Tail 2 */}
            <mesh position={[0.06, yTail * 0.7, 0]} rotation={[0, 0, -0.05]}>
              <cylinderGeometry args={[0.025, 0.025, 0.5, 6]} />
              <meshStandardMaterial color="#555" roughness={0.6} />
            </mesh>
          </group>
        );
      })}

      {/* Channel protein at x = -2 */}
      <group position={[-2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.42, 0.42, 1.6, 24, 1, true]} />
          <meshPhysicalMaterial
            color="#00f2ff"
            transparent
            opacity={0.7}
            roughness={0.3}
            clearcoat={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Inner channel highlight */}
        <mesh>
          <cylinderGeometry args={[0.2, 0.2, 1.65, 16]} />
          <meshStandardMaterial
            color="#00f2ff"
            transparent
            opacity={0.15}
            emissive="#00f2ff"
            emissiveIntensity={0.4}
          />
        </mesh>
        <Html position={[0, -1.4, 0]} center distanceFactor={10}>
          <div className="text-[10px] text-brand-cyan font-display whitespace-nowrap pointer-events-none">
            CHANNEL PROTEIN
          </div>
        </Html>
      </group>

      {/* Pump protein at x = 2 */}
      <group position={[2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.35, 1.6, 24]} />
          <meshPhysicalMaterial
            color="#ef476f"
            roughness={0.4}
            clearcoat={0.6}
          />
        </mesh>
        {/* ATP indicator */}
        <PumpATP />
        <Html position={[0, -1.4, 0]} center distanceFactor={10}>
          <div className="text-[10px] text-pink-400 font-display whitespace-nowrap pointer-events-none">
            ACTIVE PUMP (ATP)
          </div>
        </Html>
      </group>

      {/* Particles */}
      {particles.map((p, i) => (
        <group
          key={i}
          ref={(el) => {
            particleRefs.current[i] = el;
          }}
        >
          <mesh>
            <sphereGeometry args={[p.size, 16, 16]} />
            <meshStandardMaterial
              color={p.colorHead}
              emissive={p.colorHead}
              emissiveIntensity={0.5}
              roughness={0.4}
            />
          </mesh>
        </group>
      ))}

      {/* Region labels */}
      <Html position={[-5.5, 2.5, 0]} center distanceFactor={10}>
        <div className="text-[10px] text-white/50 font-display whitespace-nowrap pointer-events-none">
          OUTSIDE CELL
        </div>
      </Html>
      <Html position={[-5.5, -2.5, 0]} center distanceFactor={10}>
        <div className="text-[10px] text-white/50 font-display whitespace-nowrap pointer-events-none">
          INSIDE CELL (CYTOPLASM)
        </div>
      </Html>
    </group>
  );
}

function PumpATP() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 1.5;
      const m = ref.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.5 + Math.sin(performance.now() * 0.005) * 0.4;
    }
  });
  return (
    <mesh ref={ref} position={[0.7, 0.3, 0]}>
      <octahedronGeometry args={[0.18, 0]} />
      <meshStandardMaterial
        color="#ffd166"
        emissive="#ffd166"
        emissiveIntensity={0.6}
      />
    </mesh>
  );
}

/* ============================================================
   CELL DIVISION (MITOSIS)
   ============================================================ */

function CellDivisionScene({
  playing,
  resetKey,
  onPhase,
}: {
  playing: boolean;
  resetKey: number;
  onPhase: (i: number) => void;
}) {
  const tRef = useRef(0);
  const cellLeftRef = useRef<THREE.Group>(null);
  const cellRightRef = useRef<THREE.Group>(null);
  const envelopeRef = useRef<THREE.Mesh>(null);

  // 4 chromosome pairs (pairs of sister chromatids = X shapes)
  const chromosomeRefs = useRef<(THREE.Group | null)[]>([]);
  const chromosomeStartPositions = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      arr.push(new THREE.Vector3(Math.cos(a) * 0.6, Math.sin(a) * 0.6, 0));
    }
    return arr;
  }, []);

  // Spindle fibre refs (lines from poles to chromosomes)
  const spindleLeftRef = useRef<THREE.Group>(null);
  const spindleRightRef = useRef<THREE.Group>(null);

  useEffect(() => {
    tRef.current = 0;
  }, [resetKey]);

  useFrame((_, delta) => {
    if (playing) tRef.current += delta * 0.15;
    const t = tRef.current % 1;

    // Phases:
    // 0 - 0.25 prophase
    // 0.25 - 0.45 metaphase
    // 0.45 - 0.7 anaphase
    // 0.7 - 1.0 telophase + cytokinesis
    let phase = 0;
    if (t < 0.25) phase = 0;
    else if (t < 0.45) phase = 1;
    else if (t < 0.7) phase = 2;
    else phase = 3;
    onPhase(phase);

    // Cell separation in telophase
    let separation = 0;
    if (t > 0.7) {
      separation = easeInOut((t - 0.7) / 0.3) * 2.6;
    }
    if (cellLeftRef.current) cellLeftRef.current.position.x = -separation / 2;
    if (cellRightRef.current) cellRightRef.current.position.x = separation / 2;

    // Nuclear envelope dissolves during prophase, reforms in telophase
    if (envelopeRef.current) {
      const m = envelopeRef.current.material as THREE.MeshPhysicalMaterial;
      let opacity = 0;
      if (t < 0.2) opacity = 0.3 - (t / 0.2) * 0.3;
      else if (t > 0.85) opacity = ((t - 0.85) / 0.15) * 0.3;
      m.opacity = opacity;
      m.transparent = true;
    }

    // Chromosomes
    chromosomeRefs.current.forEach((ref, i) => {
      if (!ref) return;
      const start = chromosomeStartPositions[i];

      if (t < 0.25) {
        // Prophase — chromosomes condense (scale up) and stay in place
        const sub = t / 0.25;
        ref.position.set(start.x, start.y, 0);
        ref.scale.setScalar(0.4 + sub * 0.6);
        ref.rotation.z = sub * Math.PI * 0.5;
      } else if (t < 0.45) {
        // Metaphase — line up at the equator (x = 0)
        const sub = (t - 0.25) / 0.2;
        const targetY = -1.2 + (i / 3) * 2.4;
        ref.position.x = start.x * (1 - easeInOut(sub));
        ref.position.y = start.y * (1 - easeInOut(sub)) + targetY * easeInOut(sub);
        ref.scale.setScalar(1.0);
        ref.rotation.z = Math.PI * 0.5;
      } else if (t < 0.7) {
        // Anaphase — sister chromatids separate to opposite poles
        const sub = (t - 0.45) / 0.25;
        const targetY = -1.2 + (i / 3) * 2.4;
        const dir = i % 2 === 0 ? -1 : 1;
        // Use children to move chromatids apart
        const left = ref.children[0];
        const right = ref.children[1];
        if (left && right) {
          left.position.x = -0.15 - easeInOut(sub) * 1.5;
          right.position.x = 0.15 + easeInOut(sub) * 1.5;
        }
        ref.position.set(0, targetY, 0);
        ref.scale.setScalar(1.0);
      } else {
        // Telophase — chromatids at poles, decondense
        const sub = (t - 0.7) / 0.3;
        const targetY = -1.2 + (i / 3) * 2.4;
        const left = ref.children[0];
        const right = ref.children[1];
        if (left && right) {
          left.position.x = -1.65;
          right.position.x = 1.65;
          // Decondense (shrink)
          (left as THREE.Group).scale.setScalar(1 - sub * 0.5);
          (right as THREE.Group).scale.setScalar(1 - sub * 0.5);
        }
        ref.position.set(0, targetY * (1 - sub * 0.5), 0);
      }
    });

    // Spindle fibres only visible from prophase end onward, hidden after telophase
    const spindleVisible = t > 0.18 && t < 0.85;
    [spindleLeftRef, spindleRightRef].forEach((sref) => {
      if (!sref.current) return;
      sref.current.visible = spindleVisible;
      const m = (sref.current.children[0] as THREE.Mesh)?.material as THREE.MeshStandardMaterial;
      if (m) {
        m.transparent = true;
        m.opacity = spindleVisible ? 0.6 : 0;
      }
    });
  });

  return (
    <group>
      {/* Two daughter cell halves that separate */}
      <group ref={cellLeftRef}>
        <CellHalf side="left" />
      </group>
      <group ref={cellRightRef}>
        <CellHalf side="right" />
      </group>

      {/* Nuclear envelope (single, dissolves during mitosis) */}
      <mesh ref={envelopeRef}>
        <sphereGeometry args={[1.8, 48, 48]} />
        <meshPhysicalMaterial
          color="#7c5fff"
          transparent
          opacity={0.3}
          roughness={0.3}
          transmission={0.4}
          thickness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Centrosomes at the poles */}
      <group position={[-3, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial
            color="#00f2ff"
            emissive="#00f2ff"
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>
      <group position={[3, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial
            color="#00f2ff"
            emissive="#00f2ff"
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>

      {/* Spindle fibres */}
      <group ref={spindleLeftRef}>
        {[-1.2, -0.4, 0.4, 1.2].map((y, i) => (
          <SpindleFiber key={i} from={[-3, 0, 0]} to={[0, y, 0]} />
        ))}
      </group>
      <group ref={spindleRightRef}>
        {[-1.2, -0.4, 0.4, 1.2].map((y, i) => (
          <SpindleFiber key={i} from={[3, 0, 0]} to={[0, y, 0]} />
        ))}
      </group>

      {/* Chromosomes (4 X-shaped pairs, each pair = two chromatids as children) */}
      {Array.from({ length: 4 }).map((_, i) => (
        <group
          key={i}
          ref={(el) => {
            chromosomeRefs.current[i] = el;
          }}
        >
          <Chromatid />
          <Chromatid />
        </group>
      ))}
    </group>
  );
}

function CellHalf({ side }: { side: 'left' | 'right' }) {
  // Half-sphere shell for each daughter cell
  const ref = useRef<THREE.Mesh>(null);
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[2.6, 48, 48]} />
      <meshPhysicalMaterial
        color={side === 'left' ? '#7fe8ff' : '#a06cff'}
        transparent
        opacity={0.12}
        roughness={0.3}
        clearcoat={0.5}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Chromatid() {
  // Single chromatid: tube with constriction (centromere)
  return (
    <group>
      <mesh>
        <capsuleGeometry args={[0.13, 0.7, 8, 16]} />
        <meshStandardMaterial
          color="#ef476f"
          emissive="#aa1f3a"
          emissiveIntensity={0.4}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

function SpindleFiber({
  from,
  to,
}: {
  from: [number, number, number];
  to: [number, number, number];
}) {
  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  const quat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    dir.clone().normalize()
  );
  return (
    <mesh position={mid} quaternion={quat}>
      <cylinderGeometry args={[0.018, 0.018, len, 6]} />
      <meshStandardMaterial
        color="#00f2ff"
        transparent
        opacity={0.6}
        emissive="#00f2ff"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

/* ============================================================
   Helpers
   ============================================================ */

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/* ============================================================
   Camera & layout config per process
   ============================================================ */
const CAMERA_CONFIG: Record<ProcessId, { position: [number, number, number]; fov: number }> = {
  synthesis: { position: [0, 1.5, 11], fov: 45 },
  transport: { position: [0, 0.6, 9], fov: 45 },
  division: { position: [0, 0.5, 9], fov: 45 },
};

/* ============================================================
   Main component
   ============================================================ */

export default function CellProcesses({ onBack }: CellProcessesProps) {
  const [activeId, setActiveId] = useState<ProcessId>('synthesis');
  const [playing, setPlaying] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [phase, setPhase] = useState(0);

  const active = PROCESSES.find((p) => p.id === activeId)!;
  const cam = CAMERA_CONFIG[activeId];

  const handleSelect = (id: ProcessId) => {
    if (id === activeId) return;
    setActiveId(id);
    setPhase(0);
    setResetKey((k) => k + 1);
  };

  return (
    <div className="relative h-screen w-full bg-brand-bg overflow-hidden">
      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 z-20 p-4 md:p-6 flex items-center justify-between gap-4 pointer-events-none">
        <button
          onClick={onBack}
          className="pointer-events-auto p-3 glass rounded-xl hover:bg-white/10 transition-colors"
          aria-label="Back to dashboard"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Process tabs */}
        <div className="pointer-events-auto flex gap-1 glass p-1 rounded-2xl overflow-hidden">
          {PROCESSES.map((p) => {
            const Icon = p.icon;
            const isActive = p.id === activeId;
            return (
              <button
                key={p.id}
                onClick={() => handleSelect(p.id)}
                className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-brand-cyan text-black'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{p.title}</span>
              </button>
            );
          })}
        </div>

        {/* Playback controls */}
        <div className="pointer-events-auto flex gap-2">
          <button
            onClick={() => setPlaying((v) => !v)}
            className="p-3 glass rounded-xl hover:bg-white/10 transition-colors"
            title={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <button
            onClick={() => {
              setResetKey((k) => k + 1);
              setPhase(0);
            }}
            className="p-3 glass rounded-xl hover:bg-white/10 transition-colors"
            title="Restart"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Title overlay */}
      <div className="absolute top-24 left-4 md:left-6 z-10 max-w-xs pointer-events-none">
        <div className="glass rounded-2xl p-5 border-l-4 border-brand-cyan">
          <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-md ${active.bgColor} ${active.color} mb-3 text-xs font-bold uppercase tracking-wider`}>
            <active.icon className="w-3 h-3" />
            Animation
          </div>
          <h2 className="text-2xl font-display font-bold mb-1">{active.title}</h2>
          <p className="text-white/50 text-sm">{active.short}</p>
        </div>
      </div>

      {/* Step / phase narration (bottom-left) */}
      <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 z-10 max-w-md pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeId}-${phase}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="glass rounded-2xl p-5 border-l-4 border-brand-cyan pointer-events-auto"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
              <p className="text-brand-cyan text-xs font-bold uppercase tracking-wider">
                {active.steps[phase]?.label}
              </p>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              {active.steps[phase]?.detail}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Phase progress dots (bottom centre) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <div className="flex items-center gap-2 glass rounded-full px-4 py-2">
          {active.steps.map((s, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === phase ? 'w-8 bg-brand-cyan' : 'w-2 bg-white/20'
              }`}
              title={s.label}
            />
          ))}
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          key={activeId}
          camera={cam}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[6, 10, 6]} intensity={1.2} />
            <pointLight position={[-8, -4, 6]} intensity={0.5} color="#00f2ff" />
            <pointLight position={[8, 8, -6]} intensity={0.5} color="#a06cff" />
            <Environment preset="city" />

            {activeId === 'synthesis' && (
              <ProteinSynthesisScene
                playing={playing}
                resetKey={resetKey}
                onPhase={setPhase}
              />
            )}
            {activeId === 'transport' && (
              <MembraneTransportScene
                playing={playing}
                resetKey={resetKey}
                onPhase={setPhase}
              />
            )}
            {activeId === 'division' && (
              <CellDivisionScene
                playing={playing}
                resetKey={resetKey}
                onPhase={setPhase}
              />
            )}

            <OrbitControls
              enablePan={false}
              minDistance={5}
              maxDistance={20}
              enableDamping
              dampingFactor={0.08}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-cyan/5 rounded-full blur-[128px]" />
      </div>
    </div>
  );
}
