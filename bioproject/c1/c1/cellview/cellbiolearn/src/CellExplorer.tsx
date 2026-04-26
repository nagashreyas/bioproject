import React, { useState, useRef, Suspense, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  Html,
  RoundedBox,
  MeshTransmissionMaterial,
  Environment,
} from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import {
  ANIMAL_CELL,
  PLANT_CELL,
  NEURON_CELL,
  RBC_CELL,
  WBC_CELL,
  STEM_CELL,
  CANCER_CELL,
  FAILURE_EFFECTS,
} from './constants';
import { Organelle, CellData, CellType, FailureEffect } from './types';
import {
  ArrowLeft,
  Info,
  Layers,
  MousePointerClick,
  X,
  Scissors,
  AlertTriangle,
  RotateCcw,
  Microscope,
  HeartPulse,
  Activity,
  User,
} from 'lucide-react';

interface CellExplorerProps {
  onBack: () => void;
}

const ORGANELLE_SUMMARY: Record<string, string> = {
  nucleus: 'Stores DNA and directs all cellular activity.',
  mitochondria: 'Generates ATP energy via cellular respiration.',
  golgi: 'Modifies, sorts and packages proteins for transport.',
  er: 'Rough ER — synthesises and folds proteins on ribosomes.',
  smoothEr: 'Smooth ER — makes lipids and detoxifies chemicals.',
  ribosome: 'Builds proteins by translating messenger RNA.',
  peroxisome: 'Breaks down fatty acids and detoxifies H₂O₂.',
  centrosome: 'Organises microtubules during cell division.',
  cytoskeleton: 'Network of fibres that shapes and supports the cell.',
  lysosome: 'Digests waste using powerful enzymes.',
  'vesicle-1': 'Transports materials within the cell.',
  'vesicle-2': 'Transports materials within the cell.',
  'vesicle-3': 'Transports materials within the cell.',
  chloroplast: 'Performs photosynthesis to produce glucose.',
  vacuole: 'Stores water and maintains turgor pressure.',
  cellwall: 'Rigid cellulose layer giving structural support.',
  plasmodesmata: 'Channels through the wall linking plant cells.',
  // Neuron
  'neuron-soma': "The neuron's cell body — integrates incoming signals.",
  'neuron-dendrites': 'Branches that receive signals from other neurons.',
  'neuron-axon': 'Long fibre that carries action potentials away from the cell body.',
  'neuron-myelin': 'Insulating fatty wrap that speeds up signals.',
  'neuron-node': 'Gap in myelin where action potentials are regenerated.',
  'neuron-terminal': 'Releases neurotransmitters at the synapse.',
  // RBC
  'rbc-hemoglobin': 'Iron protein that carries oxygen — fills the entire RBC.',
  'rbc-membrane': 'Flexible bilayer that lets the RBC squeeze through capillaries.',
  'rbc-spectrin': 'Protein mesh giving the RBC its biconcave disc shape.',
  // WBC
  'wbc-nucleus': 'Multi-lobed nucleus characteristic of neutrophils.',
  'wbc-granules': 'Pouches of antimicrobial enzymes.',
  'wbc-pseudopod': 'Arm-like extensions for crawling and engulfing pathogens.',
  'wbc-mitochondria': "Powers the WBC's chase and attack.",
  // Stem
  'stem-nucleus': 'Large active nucleus — keeps all gene programs accessible.',
  'stem-mitochondria': 'Few small mitochondria — stem cells favour glycolysis.',
  'stem-membrane': 'Carries surface markers that identify pluripotency.',
  // Cancer
  'cancer-nucleus': 'Enlarged, irregular nucleus with multiple nucleoli.',
  'cancer-mitochondria': 'Excess mitochondria fuel uncontrolled growth.',
  'cancer-bleb': 'Bubble-like protrusions help invasion and metastasis.',
  'cancer-cytoskeleton': 'Disorganised internal scaffold lets the cell change shape.',
};

const CELL_DATA: Record<CellType, CellData> = {
  animal: ANIMAL_CELL,
  plant: PLANT_CELL,
  neuron: NEURON_CELL,
  rbc: RBC_CELL,
  wbc: WBC_CELL,
  stem: STEM_CELL,
  cancer: CANCER_CELL,
};

const CELL_LABELS: { type: CellType; label: string }[] = [
  { type: 'animal', label: 'Animal' },
  { type: 'plant', label: 'Plant' },
  { type: 'neuron', label: 'Neuron' },
  { type: 'rbc', label: 'RBC' },
  { type: 'wbc', label: 'WBC' },
  { type: 'stem', label: 'Stem' },
  { type: 'cancer', label: 'Cancer' },
];

const CELL_VIEW: Record<
  CellType,
  { camera: [number, number, number]; min: number; max: number; supportsCrossSection: boolean }
> = {
  animal: { camera: [0, 1.5, 9], min: 5, max: 22, supportsCrossSection: true },
  plant: { camera: [0, 1.5, 9], min: 5, max: 22, supportsCrossSection: true },
  neuron: { camera: [0, 1.5, 13], min: 7, max: 28, supportsCrossSection: false },
  rbc: { camera: [0, 2.5, 7], min: 4, max: 18, supportsCrossSection: true },
  wbc: { camera: [0, 1.5, 9], min: 5, max: 22, supportsCrossSection: true },
  stem: { camera: [0, 1.2, 7], min: 4, max: 18, supportsCrossSection: true },
  cancer: { camera: [0, 1.5, 9.5], min: 5, max: 22, supportsCrossSection: true },
};

// Components that should NOT auto-rotate (elongated or position-dependent)
const NO_SPIN_IDS = new Set([
  'neuron-axon',
  'neuron-myelin',
  'neuron-dendrites',
  'neuron-node',
  'neuron-terminal',
  'rbc-hemoglobin',
]);

/* ============================================================
   ORGANELLE GEOMETRIES — anatomically faithful & realistic
   ============================================================ */

/* ---------- Nucleus ---------- */
function Nucleus({ color }: { color: string }) {
  // Generate chromatin strands as Catmull-Rom curves inside the nucleus
  const chromatin = useMemo(() => {
    const strands: THREE.CatmullRomCurve3[] = [];
    for (let s = 0; s < 6; s++) {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i < 8; i++) {
        const r = 0.5 + Math.random() * 0.35;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        points.push(
          new THREE.Vector3(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
          )
        );
      }
      strands.push(new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5));
    }
    return strands;
  }, []);

  const pores = useMemo(() => {
    const arr: [number, number, number][] = [];
    const n = 22;
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(-1 + (2 * i) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      const r = 1.18;
      arr.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ]);
    }
    return arr;
  }, []);

  return (
    <group>
      {/* Outer nuclear envelope — translucent glassy membrane */}
      <mesh>
        <sphereGeometry args={[1.18, 96, 96]} />
        <MeshTransmissionMaterial
          color={color}
          thickness={0.4}
          transmission={0.85}
          roughness={0.15}
          ior={1.3}
          chromaticAberration={0.02}
          backside
          backsideThickness={0.2}
          samples={4}
          resolution={256}
          distortion={0.05}
          distortionScale={0.3}
        />
      </mesh>

      {/* Inner membrane (subtle inner shell) */}
      <mesh>
        <sphereGeometry args={[1.06, 64, 64]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.18}
          roughness={0.4}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Nucleolus */}
      <mesh>
        <sphereGeometry args={[0.32, 48, 48]} />
        <meshPhysicalMaterial
          color="#ffb347"
          emissive="#ff7a00"
          emissiveIntensity={0.45}
          roughness={0.35}
          clearcoat={0.6}
        />
      </mesh>
      {/* Secondary smaller nucleolus */}
      <mesh position={[0.35, -0.2, 0.15]}>
        <sphereGeometry args={[0.14, 32, 32]} />
        <meshPhysicalMaterial color="#ff9a3c" emissive="#ff5a00" emissiveIntensity={0.35} />
      </mesh>

      {/* Chromatin strands */}
      {chromatin.map((curve, i) => (
        <mesh key={i}>
          <tubeGeometry args={[curve, 64, 0.018, 6, false]} />
          <meshStandardMaterial
            color="#9b6bff"
            emissive="#5b2eb3"
            emissiveIntensity={0.4}
            roughness={0.5}
          />
        </mesh>
      ))}

      {/* Nuclear pores on the envelope */}
      {pores.map((p, i) => (
        <mesh key={i} position={p}>
          <torusGeometry args={[0.05, 0.018, 8, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#9adfff"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Mitochondrion ---------- */
function Mitochondrion({ color }: { color: string }) {
  // Realistic cristae as winding tube along the long axis
  const cristae = useMemo(() => {
    const curves: THREE.CatmullRomCurve3[] = [];
    for (let c = 0; c < 5; c++) {
      const points: THREE.Vector3[] = [];
      const yOff = (c - 2) * 0.06;
      for (let i = 0; i <= 18; i++) {
        const t = (i / 18) * Math.PI * 2;
        const x = Math.cos(t) * 0.18;
        const y = yOff + Math.sin(t * 2) * 0.04;
        const z = Math.sin(t) * 0.18;
        points.push(new THREE.Vector3(x, y, z));
      }
      curves.push(new THREE.CatmullRomCurve3(points, true));
    }
    return curves;
  }, []);

  return (
    <group>
      {/* Outer membrane — bean shape via stretched capsule */}
      <mesh scale={[1.7, 0.75, 0.75]}>
        <capsuleGeometry args={[0.3, 0.55, 24, 48]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          clearcoat={0.7}
          clearcoatRoughness={0.25}
          sheen={0.3}
          sheenColor="#ffd9b3"
        />
      </mesh>

      {/* Inner cristae (folded inner membrane) */}
      <group scale={[1.55, 0.6, 0.6]}>
        {cristae.map((curve, i) => (
          <mesh key={i}>
            <tubeGeometry args={[curve, 80, 0.025, 8, true]} />
            <meshStandardMaterial
              color="#7a2e0a"
              emissive="#3a1404"
              emissiveIntensity={0.3}
              roughness={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Matrix glow */}
      <mesh scale={[1.55, 0.6, 0.6]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color="#ff9a55"
          transparent
          opacity={0.18}
          emissive="#ff5a00"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

/* ---------- Golgi Apparatus ---------- */
function Golgi({ color }: { color: string }) {
  // Full stacked cisternae (visible from every angle) — uses solid tori with discs
  const stack = [
    { y: -0.24, r: 0.42 },
    { y: -0.12, r: 0.5 },
    { y: 0.0, r: 0.56 },
    { y: 0.12, r: 0.5 },
    { y: 0.24, r: 0.42 },
  ];

  return (
    <group>
      {stack.map((s, i) => (
        <group key={i} position={[0, s.y, 0]}>
          {/* Flattened disc body */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[s.r, s.r, 0.06, 48]} />
            <meshPhysicalMaterial
              color={color}
              roughness={0.35}
              clearcoat={0.5}
              clearcoatRoughness={0.3}
            />
          </mesh>
          {/* Rim ring for 3D depth */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[s.r, 0.04, 12, 48]} />
            <meshPhysicalMaterial
              color={color}
              roughness={0.3}
              clearcoat={0.6}
            />
          </mesh>
        </group>
      ))}

      {/* Vesicles budding off the rim */}
      {[
        [0.6, 0.28, 0.1],
        [-0.55, 0.32, -0.1],
        [0.4, -0.28, 0.2],
        [-0.35, -0.32, -0.05],
        [0.65, 0.0, -0.2],
        [-0.65, 0.0, 0.15],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.08 + (i % 2) * 0.02, 16, 16]} />
          <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Endoplasmic Reticulum ---------- */
function EndoplasmicReticulum({ color }: { color: string }) {
  // Continuous winding tube — realistic ER network
  const tubeCurve = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const angle = t * Math.PI * 6;
      const r = 0.45 + Math.sin(t * Math.PI * 3) * 0.12;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * r,
          (t - 0.5) * 0.6 + Math.sin(angle * 1.5) * 0.08,
          Math.sin(angle) * r * 0.8
        )
      );
    }
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4);
  }, []);

  // Rough ER ribosomes attached along the tube
  const ribosomes = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 1; i < 60; i++) {
      if (i % 2 === 0) {
        const t = i / 60;
        const point = tubeCurve.getPoint(t);
        const tangent = tubeCurve.getTangent(t);
        const normal = new THREE.Vector3()
          .crossVectors(tangent, new THREE.Vector3(0, 1, 0))
          .normalize()
          .multiplyScalar(0.07);
        arr.push([point.x + normal.x, point.y + normal.y, point.z + normal.z]);
      }
    }
    return arr;
  }, [tubeCurve]);

  return (
    <group>
      <mesh>
        <tubeGeometry args={[tubeCurve, 200, 0.05, 12, false]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.4}
          clearcoat={0.4}
          sheen={0.3}
          sheenColor="#ffffff"
        />
      </mesh>

      {/* Free ribosomes */}
      {ribosomes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial
            color="#1f3a5f"
            emissive="#0c1a30"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Lysosome ---------- */
function Lysosome({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.32, 48, 48]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.3}
          clearcoat={0.7}
          transmission={0.2}
          thickness={0.3}
        />
      </mesh>
      {/* Hydrolytic enzyme granules */}
      {[
        [0.1, 0.05, 0.05],
        [-0.08, 0.06, -0.04],
        [0.04, -0.1, 0.06],
        [-0.05, -0.06, -0.08],
        [0.08, 0.0, -0.1],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial
            color="#6b1e3a"
            emissive="#aa2855"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Vesicle ---------- */
function Vesicle({ color }: { color: string }) {
  return (
    <mesh>
      <sphereGeometry args={[0.22, 32, 32]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.2}
        clearcoat={0.8}
        transmission={0.4}
        thickness={0.3}
        ior={1.3}
      />
    </mesh>
  );
}

/* ---------- Chloroplast ---------- */
function Chloroplast({ color }: { color: string }) {
  return (
    <group>
      {/* Outer envelope — lens shape */}
      <mesh scale={[1.8, 0.85, 0.9]}>
        <sphereGeometry args={[0.5, 64, 64]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.4}
          clearcoat={0.6}
          transmission={0.15}
          thickness={0.3}
        />
      </mesh>

      {/* Stroma (inner matrix) */}
      <mesh scale={[1.7, 0.8, 0.85]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#1d4e2a" transparent opacity={0.4} />
      </mesh>

      {/* Grana stacks */}
      {[-0.5, -0.25, 0, 0.25, 0.5].map((x, gi) => (
        <group key={gi} position={[x, 0, 0]} rotation={[0, 0, (gi % 2 === 0 ? 0.1 : -0.1)]}>
          {[-0.1, -0.05, 0, 0.05, 0.1].map((y, si) => (
            <mesh key={si} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.022, 32]} />
              <meshPhysicalMaterial
                color="#2f7d3a"
                emissive="#0b2e10"
                emissiveIntensity={0.4}
                roughness={0.45}
                clearcoat={0.4}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Stroma lamellae connecting grana */}
      {[-0.375, -0.125, 0.125, 0.375].map((x, i) => (
        <mesh key={i} position={[x, 0, 0]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.25, 8]} />
          <meshStandardMaterial color="#2f7d3a" />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Vacuole ---------- */
function Vacuole({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.4, 96, 96]} />
        <MeshTransmissionMaterial
          color={color}
          thickness={0.6}
          transmission={0.95}
          roughness={0.05}
          ior={1.33}
          chromaticAberration={0.04}
          backside
          backsideThickness={0.3}
          samples={4}
          resolution={256}
          distortion={0.1}
          distortionScale={0.4}
        />
      </mesh>
    </group>
  );
}

/* ---------- Cell wall marker ---------- */
function CellWallMarker({ color }: { color: string }) {
  return (
    <mesh>
      <octahedronGeometry args={[0.25, 0]} />
      <meshPhysicalMaterial color={color} roughness={0.5} clearcoat={0.4} />
    </mesh>
  );
}

/* ---------- Ribosome cluster (free ribosomes) ---------- */
function Ribosome({ color }: { color: string }) {
  // Each ribosome = small + large subunit fused together
  const seeds = useMemo(() => {
    const arr: { p: [number, number, number]; r: number }[] = [];
    for (let i = 0; i < 9; i++) {
      arr.push({
        p: [
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7,
          (Math.random() - 0.5) * 0.7,
        ],
        r: 0.07 + Math.random() * 0.04,
      });
    }
    return arr;
  }, []);
  return (
    <group>
      {seeds.map((s, i) => (
        <group key={i} position={s.p}>
          <mesh>
            <sphereGeometry args={[s.r, 24, 24]} />
            <meshPhysicalMaterial color={color} roughness={0.4} clearcoat={0.6} />
          </mesh>
          <mesh position={[0, s.r * 0.55, 0]}>
            <sphereGeometry args={[s.r * 0.65, 20, 20]} />
            <meshPhysicalMaterial color="#ffd43b" roughness={0.4} clearcoat={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------- Peroxisome ---------- */
function Peroxisome({ color }: { color: string }) {
  return (
    <group>
      {/* Outer membrane */}
      <mesh>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          clearcoat={0.7}
          transmission={0.2}
          thickness={0.2}
        />
      </mesh>
      {/* Crystalline urate-oxidase core */}
      <mesh rotation={[0.4, 0.6, 0.2]}>
        <boxGeometry args={[0.22, 0.22, 0.22]} />
        <meshPhysicalMaterial color="#f59f00" roughness={0.25} clearcoat={0.9} />
      </mesh>
    </group>
  );
}

/* ---------- Centrosome (pair of centrioles) ---------- */
function Centrosome({ color }: { color: string }) {
  const Centriole = ({ rotation }: { rotation: [number, number, number] }) => (
    <group rotation={rotation}>
      {/* Barrel */}
      <mesh>
        <cylinderGeometry args={[0.13, 0.13, 0.42, 18, 1, true]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          clearcoat={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* 9 microtubule triplets around the barrel */}
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12]}
          >
            <cylinderGeometry args={[0.018, 0.018, 0.42, 8]} />
            <meshStandardMaterial color="#1864ab" />
          </mesh>
        );
      })}
    </group>
  );
  return (
    <group>
      <group position={[-0.15, 0, 0]}>
        <Centriole rotation={[0, 0, Math.PI / 2]} />
      </group>
      <group position={[0.15, 0, 0]}>
        <Centriole rotation={[Math.PI / 2, 0, 0]} />
      </group>
      {/* Pericentriolar material — soft halo */}
      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

/* ---------- Cytoskeleton (microtubules) ---------- */
function Cytoskeleton({ color }: { color: string }) {
  // Short thin tubes radiating from a local MTOC — a representative cluster
  const tubes = useMemo(() => {
    const items: { dir: [number, number, number]; len: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      items.push({
        dir: [
          Math.sin(phi) * Math.cos(theta),
          Math.sin(phi) * Math.sin(theta),
          Math.cos(phi),
        ],
        len: 0.9 + Math.random() * 0.5,
      });
    }
    return items;
  }, []);

  return (
    <group>
      {tubes.map((t, i) => {
        const dir = new THREE.Vector3(...t.dir).normalize();
        const up = new THREE.Vector3(0, 1, 0);
        const quat = new THREE.Quaternion().setFromUnitVectors(up, dir);
        return (
          <mesh
            key={i}
            quaternion={quat}
            position={[dir.x * t.len * 0.5, dir.y * t.len * 0.5, dir.z * t.len * 0.5]}
          >
            <cylinderGeometry args={[0.025, 0.025, t.len, 8]} />
            <meshStandardMaterial
              color={color}
              transparent
              opacity={0.85}
              emissive={color}
              emissiveIntensity={0.15}
            />
          </mesh>
        );
      })}
      {/* Microtubule organising centre */}
      <mesh>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshPhysicalMaterial color="#4dabf7" roughness={0.3} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

/* ---------- Smooth ER (tubules without ribosomes) ---------- */
function SmoothEr({ color }: { color: string }) {
  // Build a smooth tubular network using torus knots and bent tubes
  return (
    <group>
      <mesh rotation={[0.3, 0.5, 0]}>
        <torusKnotGeometry args={[0.55, 0.09, 96, 12, 2, 3]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          clearcoat={0.6}
          transmission={0.12}
          thickness={0.2}
        />
      </mesh>
      <mesh rotation={[1.1, 0.2, 0.6]} position={[0.05, 0.05, 0]}>
        <torusGeometry args={[0.45, 0.07, 16, 64]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          clearcoat={0.6}
        />
      </mesh>
    </group>
  );
}

/* ---------- Plasmodesmata (channels through the wall) ---------- */
function Plasmodesmata({ color }: { color: string }) {
  // Cluster of small channels arranged in a patch
  const positions = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < 7; i++) {
      arr.push([(Math.random() - 0.5) * 0.55, 0, (Math.random() - 0.5) * 0.55]);
    }
    return arr;
  }, []);
  return (
    <group>
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <cylinderGeometry args={[0.05, 0.05, 0.35, 14]} />
          <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.7} />
        </mesh>
      ))}
      {/* Patch base for visibility */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.05, 32]} />
        <meshStandardMaterial color="#5c940d" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

/* ============================================================
   NEURON parts
   ============================================================ */

function Soma({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.4, 64, 64]} />
        <MeshTransmissionMaterial
          color={color}
          thickness={0.4}
          transmission={0.7}
          roughness={0.2}
          ior={1.3}
          backside
          backsideThickness={0.2}
          samples={4}
          resolution={256}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshPhysicalMaterial
          color="#7c5fff"
          emissive="#5b2eb3"
          emissiveIntensity={0.4}
          roughness={0.4}
          clearcoat={0.6}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshPhysicalMaterial color="#ffb347" emissive="#ff7a00" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Dendrites({ color }: { color: string }) {
  const branches = useMemo(() => {
    const items: { curve: THREE.CatmullRomCurve3; radius: number }[] = [];
    for (let b = 0; b < 6; b++) {
      const angle = -Math.PI + (b - 2.5) * 0.32;
      const length = 1.3 + Math.random() * 0.4;
      const points: THREE.Vector3[] = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(
          Math.cos(angle) * length * 0.4,
          Math.sin(angle) * length * 0.4 + 0.1,
          (Math.random() - 0.5) * 0.3
        ),
        new THREE.Vector3(
          Math.cos(angle) * length * 0.8,
          Math.sin(angle) * length * 0.8 + 0.2,
          (Math.random() - 0.5) * 0.5
        ),
        new THREE.Vector3(
          Math.cos(angle) * length,
          Math.sin(angle) * length + 0.3,
          (Math.random() - 0.5) * 0.6
        ),
      ];
      items.push({
        curve: new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.3),
        radius: 0.07 + Math.random() * 0.02,
      });
    }
    return items;
  }, []);
  return (
    <group>
      {branches.map((b, i) => (
        <mesh key={i}>
          <tubeGeometry args={[b.curve, 32, b.radius, 8, false]} />
          <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Axon({ color }: { color: string }) {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <cylinderGeometry args={[0.13, 0.13, 1.7, 24]} />
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.6} />
      </mesh>
    </group>
  );
}

function MyelinSheath({ color }: { color: string }) {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      {[-0.55, 0.55].map((y, i) => (
        <group key={i} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[0.32, 0.32, 0.85, 32]} />
            <meshPhysicalMaterial color={color} roughness={0.4} clearcoat={0.6} sheen={0.3} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.1, 0.1, 0.9, 16]} />
            <meshPhysicalMaterial color="#9adfff" roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function NodeOfRanvier({ color }: { color: string }) {
  return (
    <group>
      <group rotation={[0, 0, Math.PI / 2]} position={[0, -0.4, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 0.4, 32]} />
          <meshPhysicalMaterial color="#fff4d6" roughness={0.4} clearcoat={0.5} />
        </mesh>
      </group>
      <group rotation={[0, 0, Math.PI / 2]} position={[0, 0.4, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.32, 0.4, 32]} />
          <meshPhysicalMaterial color="#fff4d6" roughness={0.4} clearcoat={0.5} />
        </mesh>
      </group>
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.14, 0.32, 24]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
        </mesh>
      </group>
    </group>
  );
}

function AxonTerminal({ color }: { color: string }) {
  const bulbs: [number, number, number][] = [
    [0.3, 0.4, 0],
    [0.5, -0.05, 0.15],
    [0.4, -0.45, -0.1],
  ];
  return (
    <group>
      {bulbs.map((b, i) => {
        const len = Math.hypot(b[0], b[1], b[2]);
        const dir = new THREE.Vector3(b[0], b[1], b[2]).normalize();
        const up = new THREE.Vector3(0, 1, 0);
        const quat = new THREE.Quaternion().setFromUnitVectors(up, dir);
        return (
          <group key={i}>
            <mesh quaternion={quat} position={[b[0] / 2, b[1] / 2, b[2] / 2]}>
              <cylinderGeometry args={[0.05, 0.05, len, 12]} />
              <meshPhysicalMaterial color="#9adfff" roughness={0.3} clearcoat={0.5} />
            </mesh>
            <mesh position={b}>
              <sphereGeometry args={[0.18, 24, 24]} />
              <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.7} />
            </mesh>
            <mesh position={[b[0] - 0.04, b[1] + 0.06, b[2]]}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial color="#ffe066" emissive="#ffe066" emissiveIntensity={0.4} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ============================================================
   RBC parts
   ============================================================ */

function Hemoglobin({ color }: { color: string }) {
  const seeds = useMemo(() => {
    const arr: { p: [number, number, number]; size: number }[] = [];
    for (let i = 0; i < 110; i++) {
      const r = Math.sqrt(Math.random()) * 1.4;
      const a = Math.random() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const profile = 0.16 + Math.pow(r / 1.4, 2) * 0.28;
      const y = (Math.random() - 0.5) * profile;
      arr.push({ p: [x, y, z], size: 0.05 + Math.random() * 0.03 });
    }
    return arr;
  }, []);
  return (
    <group>
      {seeds.map((s, i) => (
        <mesh key={i} position={s.p}>
          <sphereGeometry args={[s.size, 10, 10]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function PlasmaMembraneMarker({ color }: { color: string }) {
  const heads = useMemo(() => {
    const arr: [number, number, number][] = [];
    const n = 24;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      arr.push([Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45]);
    }
    return arr;
  }, []);
  return (
    <group>
      <mesh>
        <torusGeometry args={[0.45, 0.05, 16, 48]} />
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.7} />
      </mesh>
      {heads.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshStandardMaterial color="#9adfff" emissive="#9adfff" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function SpectrinNetwork({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.45, 1]} />
        <meshBasicMaterial color={color} wireframe />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.4, 1]} />
        <meshStandardMaterial color={color} transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

/* ============================================================
   WBC parts
   ============================================================ */

function LobedNucleus({ color }: { color: string }) {
  const lobes: [number, number, number][] = [
    [0, 0.55, 0],
    [-0.55, 0, 0.05],
    [0.55, 0, -0.05],
    [0, -0.55, 0.05],
  ];
  return (
    <group>
      {lobes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.42, 32, 32]} />
          <MeshTransmissionMaterial
            color={color}
            thickness={0.3}
            transmission={0.6}
            roughness={0.3}
            ior={1.3}
            backside
            samples={3}
            resolution={128}
          />
        </mesh>
      ))}
      {lobes.slice(1).map((p, i) => {
        const start = new THREE.Vector3(...lobes[0]);
        const end = new THREE.Vector3(...p);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        const dir = end.clone().sub(start);
        const len = dir.length();
        const up = new THREE.Vector3(0, 1, 0);
        const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
        return (
          <mesh key={i} position={[mid.x, mid.y, mid.z]} quaternion={quat}>
            <cylinderGeometry args={[0.11, 0.11, len, 12]} />
            <meshStandardMaterial color={color} transparent opacity={0.7} />
          </mesh>
        );
      })}
    </group>
  );
}

function WBCGranules({ color }: { color: string }) {
  const seeds = useMemo(() => {
    const arr: { p: [number, number, number]; size: number }[] = [];
    for (let i = 0; i < 16; i++) {
      arr.push({
        p: [
          (Math.random() - 0.5) * 0.85,
          (Math.random() - 0.5) * 0.85,
          (Math.random() - 0.5) * 0.85,
        ],
        size: 0.06 + Math.random() * 0.04,
      });
    }
    return arr;
  }, []);
  return (
    <group>
      {seeds.map((s, i) => (
        <mesh key={i} position={s.p}>
          <sphereGeometry args={[s.size, 16, 16]} />
          <meshPhysicalMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.35}
            roughness={0.35}
            clearcoat={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function Pseudopod({ color }: { color: string }) {
  return (
    <group>
      <mesh scale={[0.7, 1.3, 0.7]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.3}
          clearcoat={0.5}
          transmission={0.3}
          thickness={0.2}
        />
      </mesh>
    </group>
  );
}

/* ============================================================
   Cancer parts
   ============================================================ */

function AtypicalNucleus({ color }: { color: string }) {
  return (
    <group>
      <mesh scale={[1.2, 0.95, 1.1]}>
        <sphereGeometry args={[1.0, 64, 64]} />
        <MeshTransmissionMaterial
          color={color}
          thickness={0.4}
          transmission={0.75}
          roughness={0.25}
          ior={1.3}
          chromaticAberration={0.02}
          backside
          samples={4}
          resolution={256}
        />
      </mesh>
      {[
        [0.25, 0.15, 0.2],
        [-0.3, -0.1, 0.1],
        [0.0, 0.3, -0.25],
        [-0.15, -0.35, -0.05],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.18 - i * 0.025, 24, 24]} />
          <meshPhysicalMaterial
            color="#ffb347"
            emissive="#ff5a00"
            emissiveIntensity={0.45}
          />
        </mesh>
      ))}
    </group>
  );
}

function MembraneBleb({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.3}
          clearcoat={0.5}
          transmission={0.3}
          thickness={0.2}
          ior={1.3}
        />
      </mesh>
      <mesh position={[0.35, 0.35, 0]}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.3}
          clearcoat={0.5}
          transmission={0.3}
          thickness={0.2}
        />
      </mesh>
      <mesh position={[-0.3, 0.3, 0.15]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.3}
          clearcoat={0.5}
          transmission={0.3}
          thickness={0.2}
        />
      </mesh>
    </group>
  );
}

function DisorganizedCytoskeleton({ color }: { color: string }) {
  const tubes = useMemo(() => {
    const items: { from: [number, number, number]; to: [number, number, number] }[] = [];
    for (let i = 0; i < 16; i++) {
      const f: [number, number, number] = [
        (Math.random() - 0.5) * 0.7,
        (Math.random() - 0.5) * 0.7,
        (Math.random() - 0.5) * 0.7,
      ];
      const t: [number, number, number] = [
        f[0] + (Math.random() - 0.5) * 0.9,
        f[1] + (Math.random() - 0.5) * 0.9,
        f[2] + (Math.random() - 0.5) * 0.9,
      ];
      items.push({ from: f, to: t });
    }
    return items;
  }, []);
  return (
    <group>
      {tubes.map((t, i) => {
        const from = new THREE.Vector3(...t.from);
        const to = new THREE.Vector3(...t.to);
        const mid = from.clone().add(to).multiplyScalar(0.5);
        const dir = to.clone().sub(from);
        const len = dir.length();
        const up = new THREE.Vector3(0, 1, 0);
        const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
        return (
          <mesh key={i} position={[mid.x, mid.y, mid.z]} quaternion={quat}>
            <cylinderGeometry args={[0.025, 0.025, len, 6]} />
            <meshStandardMaterial
              color={color}
              transparent
              opacity={0.7}
              emissive={color}
              emissiveIntensity={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* ============================================================
   Interactive wrapper for each organelle
   ============================================================ */

function OrganelleModel({
  organelle,
  isSelected,
  onSelect,
  onHover,
  failingId,
}: {
  organelle: Organelle;
  isSelected: boolean;
  onSelect: (o: Organelle) => void;
  onHover: (o: Organelle | null) => void;
  failingId: string | null;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const scaleRef = useRef(1);
  const failTimeRef = useRef(0);
  const restoreTimeRef = useRef(0);
  const basePosition = useMemo(
    () => new THREE.Vector3(...organelle.position),
    [organelle.position]
  );

  const noSpin = NO_SPIN_IDS.has(organelle.id);
  const isFailing = failingId === organelle.id;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const g = groupRef.current;

    if (isFailing) {
      restoreTimeRef.current = 0;
      failTimeRef.current += delta;
      const t = failTimeRef.current;

      // ---- Death spin (overrides idle rotation) ----
      g.rotation.y += delta * 6;
      g.rotation.z = Math.sin(t * 28) * 0.45;
      g.rotation.x = Math.sin(t * 22) * 0.25;

      // ---- Position jitter / earthquake shake (decays as it dies) ----
      const shakeAmt = 0.18 * Math.max(0, 1 - t / 2.4);
      g.position.set(
        basePosition.x + (Math.random() - 0.5) * shakeAmt,
        basePosition.y + (Math.random() - 0.5) * shakeAmt,
        basePosition.z + (Math.random() - 0.5) * shakeAmt
      );

      // ---- Scale: brief panic pulse, then shrink to 0 with throbs ----
      let s: number;
      if (t < 0.45) {
        // panic — heart-attack style throb up to ~1.3
        s = 1 + Math.abs(Math.sin(t * 22)) * 0.32;
      } else {
        const dieT = Math.min(1, (t - 0.45) / 1.7);
        const base = 1 - dieT;
        const throb = Math.sin(t * 18) * 0.18 * base;
        s = Math.max(0, base + throb);
      }
      scaleRef.current = s;
      g.scale.setScalar(s);

      // ---- Blink visibility (rapid strobe for the first ~1.1s) ----
      if (t < 1.1) {
        g.visible = Math.floor(t * 14) % 2 === 0;
      } else {
        g.visible = s > 0.01;
      }
    } else {
      // ---- Restore animation ----
      if (failTimeRef.current > 0) {
        restoreTimeRef.current += delta;
        failTimeRef.current = 0;
      }
      g.visible = true;

      if (scaleRef.current < 1) {
        scaleRef.current = Math.min(1, scaleRef.current + delta * 1.6);
        g.scale.setScalar(scaleRef.current);
      }
      // Smoothly snap back to original position and rotation tilt
      g.position.lerp(basePosition, 0.25);
      g.rotation.z *= 0.85;
      g.rotation.x *= 0.85;

      // Idle gentle spin
      if (!noSpin) {
        g.rotation.y += delta * (isSelected ? 0.45 : 0.12);
      }
    }
  });

  const renderShape = () => {
    switch (organelle.id) {
      case 'nucleus':
        return <Nucleus color={organelle.color} />;
      case 'mitochondria':
        return <Mitochondrion color={organelle.color} />;
      case 'golgi':
        return <Golgi color={organelle.color} />;
      case 'er':
        return <EndoplasmicReticulum color={organelle.color} />;
      case 'smoothEr':
        return <SmoothEr color={organelle.color} />;
      case 'ribosome':
        return <Ribosome color={organelle.color} />;
      case 'peroxisome':
        return <Peroxisome color={organelle.color} />;
      case 'centrosome':
        return <Centrosome color={organelle.color} />;
      case 'cytoskeleton':
        return <Cytoskeleton color={organelle.color} />;
      case 'lysosome':
        return <Lysosome color={organelle.color} />;
      case 'chloroplast':
        return <Chloroplast color={organelle.color} />;
      case 'vacuole':
        return <Vacuole color={organelle.color} />;
      case 'cellwall':
        return <CellWallMarker color={organelle.color} />;
      case 'plasmodesmata':
        return <Plasmodesmata color={organelle.color} />;
      // Neuron
      case 'neuron-soma':
        return <Soma color={organelle.color} />;
      case 'neuron-dendrites':
        return <Dendrites color={organelle.color} />;
      case 'neuron-axon':
        return <Axon color={organelle.color} />;
      case 'neuron-myelin':
        return <MyelinSheath color={organelle.color} />;
      case 'neuron-node':
        return <NodeOfRanvier color={organelle.color} />;
      case 'neuron-terminal':
        return <AxonTerminal color={organelle.color} />;
      // RBC
      case 'rbc-hemoglobin':
        return <Hemoglobin color={organelle.color} />;
      case 'rbc-membrane':
        return <PlasmaMembraneMarker color={organelle.color} />;
      case 'rbc-spectrin':
        return <SpectrinNetwork color={organelle.color} />;
      // WBC
      case 'wbc-nucleus':
        return <LobedNucleus color={organelle.color} />;
      case 'wbc-granules':
        return <WBCGranules color={organelle.color} />;
      case 'wbc-pseudopod':
        return <Pseudopod color={organelle.color} />;
      case 'wbc-mitochondria':
        return <Mitochondrion color={organelle.color} />;
      // Stem
      case 'stem-nucleus':
        return <Nucleus color={organelle.color} />;
      case 'stem-mitochondria':
        return <Mitochondrion color={organelle.color} />;
      case 'stem-membrane':
        return <PlasmaMembraneMarker color={organelle.color} />;
      // Cancer
      case 'cancer-nucleus':
        return <AtypicalNucleus color={organelle.color} />;
      case 'cancer-mitochondria':
        return <Mitochondrion color={organelle.color} />;
      case 'cancer-bleb':
        return <MembraneBleb color={organelle.color} />;
      case 'cancer-cytoskeleton':
        return <DisorganizedCytoskeleton color={organelle.color} />;
      default:
        return <Vesicle color={organelle.color} />;
    }
  };

  const showLabel = hovered || isSelected;

  // Invisible hit-area sphere sized per organelle so clicks always register
  const hitRadius = (() => {
    switch (organelle.id) {
      case 'nucleus':
        return 1.35;
      case 'vacuole':
        return 1.55;
      case 'chloroplast':
        return 1.0;
      case 'mitochondria':
        return 0.85;
      case 'golgi':
        return 0.85;
      case 'er':
        return 0.85;
      case 'smoothEr':
        return 0.7;
      case 'centrosome':
        return 0.5;
      case 'cytoskeleton':
        return 0.55;
      case 'peroxisome':
        return 0.45;
      case 'ribosome':
        return 0.55;
      case 'plasmodesmata':
        return 0.5;
      case 'lysosome':
        return 0.55;
      case 'cellwall':
        return 0.5;
      // Neuron
      case 'neuron-soma':
        return 1.45;
      case 'neuron-dendrites':
        return 1.4;
      case 'neuron-axon':
        return 0.95;
      case 'neuron-myelin':
        return 0.95;
      case 'neuron-node':
        return 0.6;
      case 'neuron-terminal':
        return 0.7;
      // RBC
      case 'rbc-hemoglobin':
        return 1.4;
      case 'rbc-membrane':
        return 0.55;
      case 'rbc-spectrin':
        return 0.5;
      // WBC
      case 'wbc-nucleus':
        return 1.05;
      case 'wbc-granules':
        return 0.6;
      case 'wbc-pseudopod':
        return 0.7;
      case 'wbc-mitochondria':
        return 0.85;
      // Stem
      case 'stem-nucleus':
        return 1.35;
      case 'stem-mitochondria':
        return 0.85;
      case 'stem-membrane':
        return 0.55;
      // Cancer
      case 'cancer-nucleus':
        return 1.2;
      case 'cancer-mitochondria':
        return 0.85;
      case 'cancer-bleb':
        return 0.7;
      case 'cancer-cytoskeleton':
        return 0.7;
      default:
        return 0.45; // vesicles
    }
  })();

  return (
    <group
      ref={groupRef}
      position={organelle.position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(organelle);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(organelle);
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        onSelect(organelle);
      }}
    >
      {/* Transparent hit target — always picks up hover/touch from any angle.
          We keep it rendered (opacity 0) so r3f's event raycaster sees it. */}
      <mesh renderOrder={-1}>
        <sphereGeometry args={[hitRadius, 16, 16]} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
          colorWrite={false}
        />
      </mesh>

      {/* Selection halo */}
      {isSelected && (
        <mesh>
          <sphereGeometry args={[hitRadius * 1.05, 32, 32]} />
          <meshBasicMaterial color="#00f2ff" transparent opacity={0.08} />
        </mesh>
      )}

      {renderShape()}

      {showLabel && (
        <Html distanceFactor={9} center position={[0, 1.5, 0]}>
          <div
            className={`px-3 py-1 rounded-full border whitespace-nowrap pointer-events-none backdrop-blur-md ${
              isSelected
                ? 'bg-brand-cyan text-black border-brand-cyan'
                : 'bg-black/80 text-brand-cyan border-white/20'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider">{organelle.name}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

/* ============================================================
   Cytoplasm — free ribosomes, proteins and small molecules
   ============================================================ */

// Reject points outside the cell shape (sphere for animal, box for plant)
function insideCell(p: [number, number, number], isPlant: boolean) {
  if (isPlant) {
    const limit = 3.1;
    return Math.abs(p[0]) < limit && Math.abs(p[1]) < limit && Math.abs(p[2]) < limit;
  }
  return Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]) < 2.95;
}

function randomInCell(isPlant: boolean): [number, number, number] {
  const range = isPlant ? 3.1 : 3.0;
  for (let i = 0; i < 30; i++) {
    const p: [number, number, number] = [
      (Math.random() - 0.5) * range * 2,
      (Math.random() - 0.5) * range * 2,
      (Math.random() - 0.5) * range * 2,
    ];
    if (insideCell(p, isPlant)) return p;
  }
  return [0, 0, 0];
}

function CytoplasmParticles({ isPlant }: { isPlant: boolean }) {
  // Free ribosomes: small dark blue spheres scattered throughout
  const ribosomes = useMemo(
    () =>
      Array.from({ length: 180 }).map(() => ({
        position: randomInCell(isPlant),
        size: Math.random() * 0.025 + 0.025,
      })),
    [isPlant]
  );

  // Floating proteins / molecules: brighter colored small spheres
  const proteins = useMemo(
    () =>
      Array.from({ length: 90 }).map(() => {
        const palette = ['#9adfff', '#c9b6ff', '#ffd3a5', '#a3e8b0', '#f8b6d2'];
        return {
          position: randomInCell(isPlant),
          size: Math.random() * 0.03 + 0.015,
          color: palette[Math.floor(Math.random() * palette.length)],
          opacity: Math.random() * 0.4 + 0.4,
        };
      }),
    [isPlant]
  );

  // Glycogen / starch granules: a few larger softer spheres
  const granules = useMemo(
    () =>
      Array.from({ length: 14 }).map(() => ({
        position: randomInCell(isPlant),
        size: Math.random() * 0.06 + 0.06,
        color: isPlant ? '#cdeac0' : '#ffe0b2',
      })),
    [isPlant]
  );

  return (
    <group>
      {/* Free ribosomes */}
      {ribosomes.map((r, i) => (
        <mesh key={`r-${i}`} position={r.position}>
          <sphereGeometry args={[r.size, 10, 10]} />
          <meshStandardMaterial
            color="#1f3a5f"
            emissive="#0c1a30"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}

      {/* Floating proteins / small molecules */}
      {proteins.map((p, i) => (
        <mesh key={`p-${i}`} position={p.position}>
          <sphereGeometry args={[p.size, 10, 10]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={0.35}
            transparent
            opacity={p.opacity}
          />
        </mesh>
      ))}

      {/* Glycogen / starch granules */}
      {granules.map((g, i) => (
        <mesh key={`g-${i}`} position={g.position}>
          <sphereGeometry args={[g.size, 16, 16]} />
          <meshPhysicalMaterial
            color={g.color}
            roughness={0.5}
            clearcoat={0.3}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================
   Cell Membrane (with phospholipid head dots)
   ============================================================ */

function PhospholipidHeads({ isPlant }: { isPlant: boolean }) {
  const positions = useMemo(() => {
    const arr: [number, number, number][] = [];
    if (isPlant) {
      // Skip — handled by box wireframe
      return arr;
    }
    const n = 220;
    const r = 3.32;
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(-1 + (2 * i) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      arr.push([
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi),
      ]);
    }
    return arr;
  }, [isPlant]);

  if (isPlant) return null;
  return (
    <group>
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.025, 6, 6]} />
          <meshStandardMaterial
            color="#9adfff"
            emissive="#9adfff"
            emissiveIntensity={0.6}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================
   Apply clipping planes to every material in the scene
   so that organelles are cut too (not just the membrane).
   ============================================================ */
function ClipAll({ planes }: { planes: THREE.Plane[] }) {
  const { scene } = useThree();
  useEffect(() => {
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((mat) => {
        if (!mat) return;
        (mat as any).clippingPlanes = planes;
        (mat as any).clipShadows = true;
      });
    });
  });
  return null;
}

/* ============================================================
   Scene
   ============================================================ */

function CellScene({
  cellData,
  selected,
  onSelect,
  onHover,
  crossSection,
  failingId,
}: {
  cellData: CellData;
  selected: Organelle | null;
  onSelect: (o: Organelle | null) => void;
  onHover: (o: Organelle | null) => void;
  crossSection: boolean;
  failingId: string | null;
}) {
  const isPlant = cellData.type === 'plant';
  const isAnimal = cellData.type === 'animal';
  const isWBC = cellData.type === 'wbc';
  const isStem = cellData.type === 'stem';
  const isCancer = cellData.type === 'cancer';
  const isRBC = cellData.type === 'rbc';
  const isNeuron = cellData.type === 'neuron';
  const showCytoplasm = isAnimal || isPlant || isWBC || isStem || isCancer;

  // Clip the front-right half of the membrane/wall when cross-section is on
  const clipPlanes = useMemo(
    () => (crossSection ? [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0)] : []),
    [crossSection]
  );

  return (
    <>
      {/* Apply clipping to every material so organelles get cut too */}
      <ClipAll planes={clipPlanes} />

      {/* Studio lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 12, 8]} intensity={1.4} castShadow />
      <pointLight position={[-9, -6, 6]} intensity={0.7} color="#00f2ff" />
      <pointLight position={[7, 9, -7]} intensity={0.55} color="#a06cff" />
      <pointLight position={[0, -10, 0]} intensity={0.4} color="#ff8a55" />
      <Environment preset="city" />

      {/* Background catcher to deselect on empty click */}
      <mesh onPointerDown={() => onSelect(null)} visible={false}>
        <sphereGeometry args={[40, 8, 8]} />
        <meshBasicMaterial />
      </mesh>

      {/* Plant cell wall — almost transparent light green */}
      {isPlant && (
        <>
          {/* Outer wall surface */}
          <RoundedBox args={[7.8, 7.8, 7.8]} radius={0.45} smoothness={4}>
            <meshPhysicalMaterial
              color="#c3fae8"
              transparent
              opacity={crossSection ? 0.18 : 0.1}
              roughness={0.55}
              clearcoat={0.4}
              clearcoatRoughness={0.4}
              side={THREE.DoubleSide}
              clippingPlanes={clipPlanes}
              clipShadows
            />
          </RoundedBox>

          {/* Inner wall layer — gives it a hint of thickness */}
          <RoundedBox args={[7.35, 7.35, 7.35]} radius={0.4} smoothness={4}>
            <meshPhysicalMaterial
              color="#d3f9d8"
              transparent
              opacity={crossSection ? 0.12 : 0.07}
              roughness={0.5}
              side={THREE.DoubleSide}
              clippingPlanes={clipPlanes}
            />
          </RoundedBox>

        </>
      )}

      {/* Cell membrane / outer shell — depends on cell type */}
      {isPlant && (
        <RoundedBox args={[7.0, 7.0, 7.0]} radius={0.35} smoothness={4}>
          <meshPhysicalMaterial
            color="#b2f2bb"
            transparent
            opacity={crossSection ? 0.3 : 0.18}
            roughness={0.3}
            side={THREE.DoubleSide}
            clippingPlanes={clipPlanes}
          />
        </RoundedBox>
      )}
      {isAnimal && (
        <mesh>
          <sphereGeometry args={[3.3, 96, 96]} />
          <meshPhysicalMaterial
            color="#7fe8ff"
            transparent
            opacity={crossSection ? 0.3 : 0.14}
            roughness={0.3}
            clearcoat={0.4}
            side={THREE.DoubleSide}
            clippingPlanes={clipPlanes}
          />
        </mesh>
      )}
      {isWBC && (
        <mesh>
          <sphereGeometry args={[3.3, 96, 96]} />
          <meshPhysicalMaterial
            color="#9ff5b0"
            transparent
            opacity={crossSection ? 0.3 : 0.16}
            roughness={0.3}
            clearcoat={0.4}
            side={THREE.DoubleSide}
            clippingPlanes={clipPlanes}
          />
        </mesh>
      )}
      {isStem && (
        <mesh>
          <sphereGeometry args={[2.3, 96, 96]} />
          <meshPhysicalMaterial
            color="#ffd6e7"
            transparent
            opacity={crossSection ? 0.3 : 0.2}
            roughness={0.3}
            clearcoat={0.4}
            side={THREE.DoubleSide}
            clippingPlanes={clipPlanes}
          />
        </mesh>
      )}
      {isCancer && (
        <group>
          <mesh>
            <sphereGeometry args={[3.3, 96, 96]} />
            <meshPhysicalMaterial
              color="#e599f7"
              transparent
              opacity={crossSection ? 0.3 : 0.16}
              roughness={0.4}
              clearcoat={0.3}
              side={THREE.DoubleSide}
              clippingPlanes={clipPlanes}
            />
          </mesh>
          {/* Lumpy bumps to suggest irregular shape */}
          {[
            [2.5, 1.2, 0.8],
            [-2.7, 0.8, -0.6],
            [1.2, -2.6, 0.7],
            [-1.0, -2.5, -1.0],
            [0.6, 2.6, -1.2],
            [2.2, -1.5, -1.4],
          ].map((p, i) => (
            <mesh key={i} position={p as [number, number, number]}>
              <sphereGeometry args={[0.85, 32, 32]} />
              <meshPhysicalMaterial
                color="#e599f7"
                transparent
                opacity={crossSection ? 0.25 : 0.14}
                roughness={0.4}
                clearcoat={0.3}
                clippingPlanes={clipPlanes}
              />
            </mesh>
          ))}
        </group>
      )}
      {isRBC && (
        <group>
          {/* Biconcave disc body — squashed sphere */}
          <mesh scale={[1, 0.32, 1]}>
            <sphereGeometry args={[1.85, 64, 64]} />
            <meshPhysicalMaterial
              color="#ff8787"
              transparent
              opacity={crossSection ? 0.32 : 0.22}
              roughness={0.35}
              clearcoat={0.4}
              side={THREE.DoubleSide}
              clippingPlanes={clipPlanes}
            />
          </mesh>
          {/* Thick ring around the rim */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.55, 0.42, 24, 64]} />
            <meshPhysicalMaterial
              color="#ff8787"
              transparent
              opacity={crossSection ? 0.32 : 0.28}
              roughness={0.35}
              clearcoat={0.4}
              clippingPlanes={clipPlanes}
            />
          </mesh>
        </group>
      )}
      {/* Neuron has no enclosing membrane — soma + axon are the visible cell */}

      {/* Inner cytoplasm tint — very subtle so organelles are clearly visible */}
      {(isAnimal || isPlant || isWBC || isStem || isCancer) && (
        <mesh>
          {isPlant ? (
            <boxGeometry args={[6.7, 6.7, 6.7]} />
          ) : (
            <sphereGeometry args={[isStem ? 2.15 : 3.15, 64, 64]} />
          )}
          <meshStandardMaterial
            color={isPlant ? '#0c3d3d' : isCancer ? '#3a0a3a' : '#0a3a4a'}
            transparent
            opacity={0.04}
            side={THREE.BackSide}
            clippingPlanes={clipPlanes}
          />
        </mesh>
      )}

      {showCytoplasm && <CytoplasmParticles isPlant={isPlant} />}

      {cellData.organelles.map((o) => (
        <OrganelleModel
          key={o.id}
          organelle={o}
          isSelected={selected?.id === o.id}
          onSelect={onSelect}
          onHover={onHover}
          failingId={failingId}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={CELL_VIEW[cellData.type].min}
        maxDistance={CELL_VIEW[cellData.type].max}
        autoRotate={!isNeuron}
        autoRotateSpeed={0.3}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}

/* ============================================================
   Main exported component
   ============================================================ */

export default function CellExplorer({ onBack }: CellExplorerProps) {
  const [cellType, setCellType] = useState<CellType>('animal');
  const [hovered, setHovered] = useState<Organelle | null>(null);
  const [selected, setSelected] = useState<Organelle | null>(null);
  const [crossSection, setCrossSection] = useState(false);
  const [failingId, setFailingId] = useState<string | null>(null);
  const [overlayOpen, setOverlayOpen] = useState(false);

  // Clear any in-progress failure simulation when the user switches selection
  useEffect(() => {
    if (failingId && selected?.id !== failingId) {
      setFailingId(null);
      setOverlayOpen(false);
    }
  }, [selected, failingId]);

  // Wait for the death animation to finish before showing the consequences panel
  useEffect(() => {
    if (!failingId) {
      setOverlayOpen(false);
      return;
    }
    const timer = setTimeout(() => setOverlayOpen(true), 2200);
    return () => clearTimeout(timer);
  }, [failingId]);
  const cellData = CELL_DATA[cellType];
  const view = CELL_VIEW[cellType];

  const active = selected ?? hovered;
  const summary = active ? ORGANELLE_SUMMARY[active.id] ?? '' : '';

  return (
    <div className="relative h-screen w-full bg-brand-bg overflow-hidden">
      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start pointer-events-auto">
          <button
            onClick={onBack}
            className="p-3 glass rounded-xl hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="flex gap-2 items-center flex-wrap justify-end">
            {view.supportsCrossSection && (
              <button
                onClick={() => setCrossSection((v) => !v)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors glass ${
                  crossSection
                    ? 'bg-brand-cyan text-black hover:bg-brand-cyan'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
                title="Toggle cross-section view"
              >
                <Scissors className="w-4 h-4" />
                {crossSection ? 'Cross-section: ON' : 'Cross-section'}
              </button>
            )}

            <div className="flex gap-1 glass p-1 rounded-xl flex-wrap">
              {CELL_LABELS.map((c) => (
                <button
                  key={c.type}
                  onClick={() => {
                    setCellType(c.type);
                    setSelected(null);
                    if (!CELL_VIEW[c.type].supportsCrossSection) setCrossSection(false);
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    cellType === c.type
                      ? 'bg-brand-cyan text-black'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-md pointer-events-auto">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.id + (selected ? '-sel' : '-hov')}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-6 rounded-2xl border-l-4 border-brand-cyan relative"
              >
                {selected && (
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-3 right-3 p-1 rounded-md text-white/50 hover:text-white hover:bg-white/10"
                    aria-label="Close details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <div className="flex items-center gap-2 mb-2">
                  <Info className="w-5 h-5 text-brand-cyan" />
                  <h3 className="text-xl font-bold uppercase tracking-tight">{active.name}</h3>
                </div>
                {summary && (
                  <p className="text-brand-cyan/90 font-medium text-sm mb-2">{summary}</p>
                )}
                <p className="text-white/70 leading-relaxed text-sm">{active.description}</p>
                {!selected && (
                  <p className="text-[11px] text-white/40 mt-3 flex items-center gap-1">
                    <MousePointerClick className="w-3 h-3" />
                    Click to pin details
                  </p>
                )}
                {selected && FAILURE_EFFECTS[selected.id] && (
                  <button
                    onClick={() => setFailingId(selected.id)}
                    disabled={failingId === selected.id}
                    className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600/90 to-orange-600/90 hover:from-rose-500 hover:to-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold uppercase tracking-wide shadow-lg shadow-rose-900/40 transition"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    What if this dies?
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass p-6 rounded-2xl border-l-4 border-white/20"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Layers className="w-5 h-5 text-white/40" />
                  <h3 className="text-xl font-bold text-white/40 uppercase tracking-tight">
                    Interactive Explorer
                  </h3>
                </div>
                <p className="text-white/40 leading-relaxed text-sm">
                  Hover an organelle to preview it, or click to pin its details and one-line
                  explanation.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          key={cellType}
          camera={{ position: view.camera, fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, localClippingEnabled: true }}
          onCreated={({ gl }) => {
            gl.localClippingEnabled = true;
          }}
        >
          <Suspense fallback={null}>
            <CellScene
              cellData={cellData}
              selected={selected}
              onSelect={setSelected}
              onHover={setHovered}
              crossSection={crossSection}
              failingId={failingId}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-cyan/5 rounded-full blur-[128px]" />
      </div>

      {/* "Dying..." status badge while the animation plays */}
      <AnimatePresence>
        {failingId && !overlayOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-4 py-2 rounded-full bg-rose-600/90 border border-rose-300/40 shadow-2xl shadow-rose-900/40 backdrop-blur-md"
          >
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-white"
            />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Component failing…
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Failure Consequences Overlay (appears after the death animation) */}
      <FailureOverlay
        failingId={overlayOpen ? failingId : null}
        organelle={
          overlayOpen ? cellData.organelles.find((o) => o.id === failingId) ?? null : null
        }
        onClose={() => {
          setFailingId(null);
          setOverlayOpen(false);
        }}
      />
    </div>
  );
}

/* ============================================================
   FAILURE OVERLAY — shows what happens when an organelle "dies"
   ============================================================ */

function FailureOverlay({
  failingId,
  organelle,
  onClose,
}: {
  failingId: string | null;
  organelle: Organelle | null;
  onClose: () => void;
}) {
  const effect: FailureEffect | undefined = failingId ? FAILURE_EFFECTS[failingId] : undefined;

  return (
    <AnimatePresence>
      {failingId && effect && organelle && (
        <motion.div
          key={failingId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', damping: 22, stiffness: 240 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl glass border border-rose-500/30 rounded-3xl shadow-2xl shadow-rose-900/40 overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-rose-600/40 via-orange-500/30 to-rose-600/40 border-b border-rose-400/30 flex items-start gap-3">
              <div className="p-2 rounded-xl bg-rose-500/30 border border-rose-300/40">
                <AlertTriangle className="w-5 h-5 text-rose-100" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-[0.2em] text-rose-200/80 font-bold">
                  Simulation · Component Failure
                </p>
                <h2 className="text-xl md:text-2xl font-black text-white leading-tight mt-0.5">
                  {effect.title}
                </h2>
                <p className="text-xs text-white/70 mt-1">
                  Watching what happens when{' '}
                  <span className="text-rose-200 font-semibold">{organelle.name}</span> stops
                  working
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close simulation"
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cards: Cell · Tissue · Organ · Organism */}
            <div className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-h-[55vh] overflow-y-auto">
              <ConsequenceCard
                index={0}
                level="Cellular"
                icon={<Microscope className="w-4 h-4" />}
                accent="from-cyan-500/30 to-cyan-700/10 border-cyan-400/30 text-cyan-200"
                text={effect.cell}
              />
              <ConsequenceCard
                index={1}
                level="Tissue"
                icon={<Layers className="w-4 h-4" />}
                accent="from-emerald-500/30 to-emerald-700/10 border-emerald-400/30 text-emerald-200"
                text={effect.tissue}
              />
              <ConsequenceCard
                index={2}
                level="Organ"
                icon={<HeartPulse className="w-4 h-4" />}
                accent="from-amber-500/30 to-amber-700/10 border-amber-400/30 text-amber-200"
                text={effect.organ}
              />
              <ConsequenceCard
                index={3}
                level="Organism"
                icon={<User className="w-4 h-4" />}
                accent="from-rose-500/30 to-rose-700/10 border-rose-400/30 text-rose-200"
                text={effect.organism}
              />
              {effect.example && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="md:col-span-2 mt-1 p-4 rounded-xl bg-white/5 border border-white/10 flex gap-3"
                >
                  <Activity className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] font-bold text-brand-cyan/90">
                      Real-world link
                    </p>
                    <p className="text-sm text-white/80 mt-1 leading-relaxed">{effect.example}</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 md:px-6 py-4 border-t border-white/10 bg-black/30 flex items-center justify-between gap-3">
              <p className="text-[11px] text-white/50">
                Watch the 3D view — the dying part shrinks and collapses in real time.
              </p>
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/90 hover:bg-emerald-400 text-white text-sm font-bold uppercase tracking-wide shadow-lg shadow-emerald-900/40 transition"
              >
                <RotateCcw className="w-4 h-4" />
                Restore Cell
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ConsequenceCard({
  index,
  level,
  icon,
  accent,
  text,
}: {
  index: number;
  level: string;
  icon: React.ReactNode;
  accent: string;
  text: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 + index * 0.09, duration: 0.3 }}
      className={`p-4 rounded-2xl bg-gradient-to-br ${accent} border backdrop-blur-sm`}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 rounded-lg bg-white/10">{icon}</div>
        <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-90">
          {level} level
        </p>
      </div>
      <p className="text-sm text-white/90 leading-relaxed">{text}</p>
    </motion.div>
  );
}
