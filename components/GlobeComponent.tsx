"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { type Locale, MAP_CONTROL_COPY } from "@/lib/i18n/ui";
import type { F1Circuit } from "@/data/f1Circuits";

type GlobeComponentProps = {
  locale: Locale;
  selectedCircuitId: string | null;
  onSelectCircuit: (circuitId: string) => void;
  circuits: F1Circuit[];
  presentationPhase?: "idle" | "launching" | "revealed";
};

type FocusCameraFn = (latitude: number, longitude: number, distance?: number) => void;

type MarkerMeta = {
  group: THREE.Group;
  core: THREE.Sprite;
  halo: THREE.Mesh;
  ring: THREE.Mesh;
  hitArea: THREE.Mesh;
  circuitId: string;
  phase: number;
  coreBaseScale: number;
  showInOverview: boolean;
  visibleAtOrBelowDistance: number;
};

type ArcMeta = {
  coreMaterial: THREE.MeshBasicMaterial;
  glowMaterial: THREE.MeshBasicMaterial;
  phase: number;
  intensity: number;
};

type GlobeLabelMeta = {
  sprite: THREE.Sprite;
  material: THREE.SpriteMaterial;
  kind: "country" | "city";
  priority: number;
  weight: number;
  baseScale: THREE.Vector3;
};

const GLOBE_RADIUS = 1.54;
const DEFAULT_CAMERA_DISTANCE = 10.2;
const CIRCUIT_FOCUS_DISTANCE = 7.2;
const GLOBE_CENTER = new THREE.Vector3(0, 0.08, 0);
const PRIMARY_BORDER_COLOR = "rgba(255, 255, 255, 0.84)";
const PRIMARY_BORDER_GLOW = "rgba(255, 255, 255, 0.38)";
const INITIAL_FOCUS = { latitude: 48, longitude: 0, distance: DEFAULT_CAMERA_DISTANCE };
const INTRO_FOCUS = { latitude: 48, longitude: 0, distance: 14 };
const DEFAULT_AUTO_ROTATE_SPEED = 0.9;
const INTRO_SPIN_START_SPEED = 22;
const INTRO_SPIN_DECEL_DURATION = 5.2;
const REVEAL_FADE_DURATION = 1.08;

function hexToColor(hex: string) {
  return new THREE.Color(hex);
}

function latLngToVector3(latitude: number, longitude: number, radius: number) {
  const phi = THREE.MathUtils.degToRad(90 - latitude);
  const theta = THREE.MathUtils.degToRad(longitude + 180);

  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function getFocusedCameraPosition(latitude: number, longitude: number, distance: number) {
  return latLngToVector3(latitude, longitude, distance).add(GLOBE_CENTER.clone());
}

function interpolateUnitVectors(start: THREE.Vector3, end: THREE.Vector3, t: number) {
  const startDirection = start.clone().normalize();
  const endDirection = end.clone().normalize();
  const dot = THREE.MathUtils.clamp(startDirection.dot(endDirection), -1, 1);
  const angle = Math.acos(dot);

  if (angle < 1e-5) {
    return startDirection;
  }

  const sinAngle = Math.sin(angle);

  if (Math.abs(sinAngle) < 1e-5) {
    const fallbackAxis = new THREE.Vector3(0, 1, 0);
    const axis = startDirection.clone().cross(fallbackAxis).normalize();

    if (axis.lengthSq() < 1e-5) {
      axis.set(1, 0, 0);
    }

    return startDirection.clone().applyAxisAngle(axis, Math.PI * t).normalize();
  }

  const startWeight = Math.sin((1 - t) * angle) / sinAngle;
  const endWeight = Math.sin(t * angle) / sinAngle;

  return startDirection
    .clone()
    .multiplyScalar(startWeight)
    .add(endDirection.clone().multiplyScalar(endWeight))
    .normalize();
}

function createOrbitalArcCurve(start: THREE.Vector3, end: THREE.Vector3, intensity: number) {
  const startDirection = start.clone().normalize();
  const endDirection = end.clone().normalize();
  const angularDistance = Math.acos(
    THREE.MathUtils.clamp(startDirection.dot(endDirection), -1, 1)
  );
  const segments = Math.max(72, Math.round(72 + (angularDistance / Math.PI) * 56));
  const baseRadius = GLOBE_RADIUS * 1.028;
  const arcLift = THREE.MathUtils.lerp(0.22, 0.82, angularDistance / Math.PI) + intensity * 0.16;
  const points: THREE.Vector3[] = [];

  for (let index = 0; index <= segments; index += 1) {
    const t = index / segments;
    const direction = interpolateUnitVectors(startDirection, endDirection, t);
    const radius = baseRadius + Math.sin(Math.PI * t) * arcLift;
    points.push(direction.multiplyScalar(radius));
  }

  return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.5);
}

function createAtmosphereShell(radius: number) {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius, 64, 64),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      uniforms: {
        glowColor: { value: new THREE.Color("#dffcf6") }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          float rim = 1.0 - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0);
          float intensity = pow(rim, 2.8);
          gl_FragColor = vec4(glowColor, intensity * 0.54);
        }
      `
    })
  );
}

function createGridGroup(radius: number) {
  const group = new THREE.Group();
  const faintMaterial = new THREE.LineBasicMaterial({
    color: "#5c6d73",
    transparent: true,
    opacity: 0.24
  });
  const accentMaterial = new THREE.LineBasicMaterial({
    color: "#d8fffa",
    transparent: true,
    opacity: 0.32
  });

  for (let latitude = -60; latitude <= 60; latitude += 30) {
    const points: THREE.Vector3[] = [];
    for (let longitude = -180; longitude <= 180; longitude += 4) {
      points.push(latLngToVector3(latitude, longitude, radius));
    }
    group.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        latitude === 0 ? accentMaterial : faintMaterial
      )
    );
  }

  for (let longitude = -150; longitude <= 180; longitude += 30) {
    const points: THREE.Vector3[] = [];
    for (let latitude = -90; latitude <= 90; latitude += 3) {
      points.push(latLngToVector3(latitude, longitude, radius));
    }
    group.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        longitude === 0 ? accentMaterial : faintMaterial
      )
    );
  }

  return group;
}

function createStarField(count: number, innerRadius: number, outerRadius: number) {
  const geometry = new THREE.BufferGeometry();
  const vertices = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const distance = THREE.MathUtils.lerp(innerRadius, outerRadius, Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const vector = new THREE.Vector3().setFromSpherical(
      new THREE.Spherical(distance, phi, theta)
    );
    vertices[index * 3] = vector.x;
    vertices[index * 3 + 1] = vector.y;
    vertices[index * 3 + 2] = vector.z;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: "#f7ffff",
      size: 0.038,
      transparent: true,
      opacity: 0.82,
      sizeAttenuation: true,
      depthWrite: false
    })
  );
}

function createCircuitMarkerTexture(circuit: F1Circuit) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  if (!context) {
    return texture;
  }

  context.clearRect(0, 0, size, size);
  context.save();
  context.beginPath();
  context.arc(size / 2, size / 2, size * 0.46, 0, Math.PI * 2);
  context.closePath();
  context.fillStyle = "rgba(42,255,184,0.9)";
  context.shadowColor = "rgba(42,255,184,0.5)";
  context.shadowBlur = 20;
  context.fill();
  context.restore();

  context.save();
  context.beginPath();
  context.arc(size / 2, size / 2, size * 0.36, 0, Math.PI * 2);
  context.closePath();
  context.strokeStyle = "#1cffb3";
  context.lineWidth = 4;
  context.stroke();
  context.restore();

  context.fillStyle = "#ffffff";
  context.font = "bold 48px monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(circuit.country.substring(0, 2).toUpperCase(), size / 2, size / 2);

  texture.needsUpdate = true;
  return texture;
}

function createCircuitMarker(
  circuit: F1Circuit,
  phase: number,
  showInOverview: boolean,
  visibleAtOrBelowDistance: number
) {
  const group = new THREE.Group();
  const position = latLngToVector3(circuit.latitude, circuit.longitude, GLOBE_RADIUS * 1.016);
  const normal = position.clone().normalize();
  const accentColor = new THREE.Color("#2affb8");

  group.position.copy(position);
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(0.066, 16, 16),
    new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.13,
      depthWrite: false
    })
  );

  const markerTexture = createCircuitMarkerTexture(circuit);

  const core = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: markerTexture,
      transparent: true,
      opacity: 0.98,
      depthWrite: false
    })
  );
  const coreBaseScale = 0.116;
  core.scale.setScalar(coreBaseScale);
  core.position.z = 0.028;

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.071, 0.0035, 10, 48),
    new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    })
  );

  const hitArea = new THREE.Mesh(
    new THREE.SphereGeometry(0.092, 10, 10),
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.001,
      depthWrite: false
    })
  );

  hitArea.userData.circuitId = circuit.id;

  group.add(halo);
  group.add(core);
  group.add(ring);
  group.add(hitArea);

  return {
    group,
    core,
    halo,
    ring,
    hitArea,
    circuitId: circuit.id,
    phase,
    coreBaseScale,
    showInOverview,
    visibleAtOrBelowDistance
  };
}

export function GlobeComponent({
  locale,
  selectedCircuitId,
  onSelectCircuit,
  circuits,
  presentationPhase = "revealed"
}: GlobeComponentProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedCircuitIdRef = useRef<string | null>(selectedCircuitId);
  const hoveredCircuitIdRef = useRef<string | null>(null);
  const focusCameraRef = useRef<FocusCameraFn>(() => undefined);
  const pendingCameraGoalRef = useRef<THREE.Vector3 | null>(null);
  const introSpinElapsedRef = useRef(0);
  const revealFadeElapsedRef = useRef(0);
  const autoSpinRef = useRef(true);
  const arcVisibilityRef = useRef(true);
  const [isAutoSpinEnabled, setIsAutoSpinEnabled] = useState(true);
  const [isArcVisible, setIsArcVisible] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const copy = MAP_CONTROL_COPY[locale];

  selectedCircuitIdRef.current = selectedCircuitId;
  autoSpinRef.current = isAutoSpinEnabled;
  arcVisibilityRef.current = isArcVisible;

  useEffect(() => {
    if (presentationPhase === "launching") {
      introSpinElapsedRef.current = 0;
      revealFadeElapsedRef.current = 0;
    }

    if (presentationPhase === "revealed") {
      revealFadeElapsedRef.current = 0;
    }

    if (presentationPhase === "idle") {
      introSpinElapsedRef.current = 0;
      revealFadeElapsedRef.current = 0;
    }
  }, [presentationPhase]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
      setRenderError(null);
    } catch (error) {
      setRenderError(error instanceof Error ? error.message : "WebGL renderer unavailable");
      return;
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    const root = new THREE.Group();
    const globeGroup = new THREE.Group();
    const arcGroup = new THREE.Group();
    const markerGroup = new THREE.Group();
    const markerHitAreas: THREE.Object3D[] = [];
    const markers: MarkerMeta[] = [];
    const markersByCircuitId = new Map<string, MarkerMeta>();
    const arcs: ArcMeta[] = [];
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pointerState = { active: false, moved: false, startX: 0, startY: 0 };
    let animationFrame = 0;
    let disposed = false;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor("#02050a", 0);
    container.appendChild(renderer.domElement);

    scene.add(root);
    root.add(createStarField(1800, 10, 22));
    root.add(globeGroup);
    globeGroup.position.copy(GLOBE_CENTER);

    scene.add(new THREE.AmbientLight("#d9f7ef", 0.52));

      const keyLight = new THREE.DirectionalLight("#f4fffd", 1.82);
      keyLight.position.set(4.2, 2.4, 5.6);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight("#88fff4", 1.62, 18, 2);
      rimLight.position.set(-5.8, -2.4, -3.2);
      scene.add(rimLight);

      // Load NASA Earth textures for realistic rendering
      const textureLoader = new THREE.TextureLoader();
      
      // Earth texture from NASA (using public domain textures)
      const earthTexture = textureLoader.load(
        "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
        () => {
          console.log("Earth texture loaded successfully");
        },
        undefined,
        (error) => {
          console.log("Earth texture failed to load, using fallback");
        }
      );
      
      const earthBumpMap = textureLoader.load(
        "https://unpkg.com/three-globe/example/img/earth-topology.png",
        () => {
          console.log("Earth bump map loaded successfully");
        },
        undefined,
        (error) => {
          console.log("Earth bump map failed to load");
        }
      );

      const globe = new THREE.Mesh(
        new THREE.SphereGeometry(GLOBE_RADIUS, 128, 128),
        new THREE.MeshStandardMaterial({
          map: earthTexture,
          bumpMap: earthBumpMap,
          bumpScale: 0.05,
          metalness: 0.1,
          roughness: 0.8
        })
      );

      const innerShell = new THREE.Mesh(
        new THREE.SphereGeometry(GLOBE_RADIUS * 1.006, 64, 64),
        new THREE.MeshBasicMaterial({
          color: "#dffcf7",
          transparent: true,
          opacity: 0.052,
          depthWrite: false
        })
      );

      const auraRing = new THREE.Mesh(
        new THREE.TorusGeometry(GLOBE_RADIUS * 1.12, 0.004, 10, 220),
        new THREE.MeshBasicMaterial({
          color: "#bff7ed",
          transparent: true,
          opacity: 0.12,
          depthWrite: false
        })
      );
      auraRing.rotation.x = Math.PI * 0.72;
      auraRing.rotation.z = Math.PI * 0.15;

      globeGroup.add(globe);
      globeGroup.add(innerShell);
      globeGroup.add(createAtmosphereShell(GLOBE_RADIUS * 1.12));
      globeGroup.add(createGridGroup(GLOBE_RADIUS * 1.002));
      globeGroup.add(auraRing);
      globeGroup.add(arcGroup);
      globeGroup.add(markerGroup);
      arcGroup.visible = arcVisibilityRef.current;

      // Create flight paths between selected circuits
      const createFlightPath = (startCircuit: F1Circuit, endCircuit: F1Circuit, index: number) => {
        const startPos = latLngToVector3(startCircuit.latitude, startCircuit.longitude, GLOBE_RADIUS * 1.001);
        const endPos = latLngToVector3(endCircuit.latitude, endCircuit.longitude, GLOBE_RADIUS * 1.001);
        
        const curve = createOrbitalArcCurve(startPos, endPos, 0.5);
        const points = curve.getPoints(128);
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        
        // Create glow material for arc
        const glowMaterial = new THREE.MeshBasicMaterial({
          color: new THREE.Color("#2affb8"),
          transparent: true,
          opacity: 0.3,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });
        
        const coreMaterial = new THREE.MeshBasicMaterial({
          color: new THREE.Color("#2affb8"),
          transparent: true,
          opacity: 0.8,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });
        
        // Create tube geometry for the arc
        const tubeGeometry = new THREE.TubeGeometry(curve, 128, 0.008, 8, false);
        const glowTubeGeometry = new THREE.TubeGeometry(curve, 128, 0.015, 8, false);
        
        const coreMesh = new THREE.Mesh(tubeGeometry, coreMaterial);
        const glowMesh = new THREE.Mesh(glowTubeGeometry, glowMaterial);
        
        arcGroup.add(coreMesh);
        arcGroup.add(glowMesh);
        
        arcs.push({
          coreMaterial,
          glowMaterial,
          phase: index * 0.8,
          intensity: 0.8
        });
      };
      
      // Create some sample flight paths between popular circuits
      const popularCircuits = circuits.filter(c => c.showInOverview && c.priority === 1).slice(0, 6);
      for (let i = 0; i < popularCircuits.length - 1; i++) {
        createFlightPath(popularCircuits[i], popularCircuits[i + 1], i);
      }
      if (popularCircuits.length > 1) {
        createFlightPath(popularCircuits[popularCircuits.length - 1], popularCircuits[0], popularCircuits.length);
      }

    circuits.forEach((circuit, index) => {
      if (!circuit.showInOverview) return;
      
      const marker = createCircuitMarker(
        circuit,
        index * 0.65,
        circuit.showInOverview,
        circuit.visibleAtOrBelowDistance ?? 8.1
      );
      marker.group.userData.circuitId = circuit.id;
      markerGroup.add(marker.group);
      markerHitAreas.push(marker.group.children[3] as THREE.Object3D);
      markers.push(marker);
      markersByCircuitId.set(circuit.id, marker);
    });

    const updateRendererSize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const initialFocus = presentationPhase === "revealed" ? INITIAL_FOCUS : INTRO_FOCUS;

    camera.position.copy(
      getFocusedCameraPosition(initialFocus.latitude, initialFocus.longitude, initialFocus.distance)
    );

    focusCameraRef.current = (latitude, longitude, distance = DEFAULT_CAMERA_DISTANCE) => {
      pendingCameraGoalRef.current = getFocusedCameraPosition(latitude, longitude, distance);
    };

    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.68;
    controls.zoomSpeed = 0.88;
    controls.autoRotate = true;
    controls.autoRotateSpeed = DEFAULT_AUTO_ROTATE_SPEED;
    controls.minDistance = 4.8;
    controls.maxDistance = 14;
    controls.target.copy(GLOBE_CENTER);
    camera.lookAt(GLOBE_CENTER);
    controls.update();

    const resolveVisibleIntersectionCircuitId = () => {
      const cameraDistance = camera.position.distanceTo(GLOBE_CENTER);
      const intersections = raycaster.intersectObjects(markerHitAreas, false);

      for (const intersection of intersections) {
        const circuitId = intersection.object.userData.circuitId;

        if (typeof circuitId !== "string") {
          continue;
        }

        const marker = markersByCircuitId.get(circuitId);

        if (!marker) {
          continue;
        }

        const isVisible =
          marker.showInOverview ||
          cameraDistance <= marker.visibleAtOrBelowDistance ||
          circuitId === selectedCircuitIdRef.current;

        if (isVisible && marker.group.visible && marker.hitArea.visible) {
          return circuitId;
        }
      }

      return null;
    };

    const handlePointerDown = (event: PointerEvent) => {
      pointerState.active = true;
      pointerState.moved = false;
      pointerState.startX = event.clientX;
      pointerState.startY = event.clientY;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (
        pointerState.active &&
        Math.hypot(event.clientX - pointerState.startX, event.clientY - pointerState.startY) > 5
      ) {
        pointerState.moved = true;
      }

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hoveredCircuitId = resolveVisibleIntersectionCircuitId();
      hoveredCircuitIdRef.current = hoveredCircuitId;
      renderer.domElement.style.cursor = hoveredCircuitId ? "pointer" : "grab";
    };

    const handlePointerUp = () => {
      pointerState.active = false;
    };

    const handleClick = (event: MouseEvent) => {
      if (pointerState.moved) {
        pointerState.moved = false;
        return;
      }

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const circuitId = resolveVisibleIntersectionCircuitId();

      if (typeof circuitId === "string") {
        onSelectCircuit(circuitId);
      }
    };

    const handleControlStart = () => {
      pendingCameraGoalRef.current = null;
      renderer.domElement.style.cursor = "grabbing";
    };

    const handleControlEnd = () => {
      renderer.domElement.style.cursor = "grab";
    };

    const handlePointerLeave = () => {
      hoveredCircuitIdRef.current = null;
      renderer.domElement.style.cursor = "grab";
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);
    renderer.domElement.addEventListener("click", handleClick);
    controls.addEventListener("start", handleControlStart);
    controls.addEventListener("end", handleControlEnd);
    renderer.domElement.style.cursor = "grab";

    updateRendererSize();
    window.addEventListener("resize", updateRendererSize);

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrame = window.requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsed = clock.elapsedTime;
      const cameraGoal = pendingCameraGoalRef.current;
      const isPresentationReady = presentationPhase === "revealed";
      const isRevealing = presentationPhase === "revealed";
      const isPresentationActive =
        presentationPhase === "launching" || presentationPhase === "revealed";

      if (isPresentationActive && introSpinElapsedRef.current < INTRO_SPIN_DECEL_DURATION) {
        introSpinElapsedRef.current = Math.min(
          INTRO_SPIN_DECEL_DURATION,
          introSpinElapsedRef.current + delta
        );
      }

      if (isRevealing) {
        revealFadeElapsedRef.current += delta;
      }

      const introSpinProgress = THREE.MathUtils.clamp(
        introSpinElapsedRef.current / INTRO_SPIN_DECEL_DURATION,
        0,
        1
      );
      const revealProgress = THREE.MathUtils.clamp(
        revealFadeElapsedRef.current / REVEAL_FADE_DURATION,
        0,
        1
      );
      const easedRevealProgress = 1 - (1 - revealProgress) ** 3;
      const easedSpinProgress = 1 - (1 - introSpinProgress) ** 2.35;
      const introAutoRotateSpeed = THREE.MathUtils.lerp(
        INTRO_SPIN_START_SPEED,
        DEFAULT_AUTO_ROTATE_SPEED,
        easedSpinProgress
      );

      controls.autoRotate = isPresentationActive && autoSpinRef.current && !cameraGoal;
      controls.autoRotateSpeed = introAutoRotateSpeed;
      controls.enabled = isPresentationReady;
      markerGroup.visible = isPresentationReady || revealProgress > 0.01;
      arcGroup.visible = (isPresentationReady || revealProgress > 0.01) && arcVisibilityRef.current;

      if (cameraGoal) {
        const currentOffset = camera.position.clone().sub(GLOBE_CENTER);
        const goalOffset = cameraGoal.clone().sub(GLOBE_CENTER);
        const currentDistance = currentOffset.length();
        const goalDistance = goalOffset.length();
        const nextDistance = THREE.MathUtils.lerp(currentDistance, goalDistance, 0.085);
        const nextDirection = currentOffset
          .normalize()
          .lerp(goalOffset.normalize(), 0.09)
          .normalize();
        const nextPosition = nextDirection.multiplyScalar(nextDistance).add(GLOBE_CENTER.clone());

        camera.position.copy(nextPosition);

        if (
          camera.position.distanceTo(cameraGoal) < 0.03 ||
          nextDirection.angleTo(goalOffset.normalize()) < 0.002
        ) {
          camera.position.copy(cameraGoal);
          pendingCameraGoalRef.current = null;
        }
      }

      const cameraDistance = camera.position.distanceTo(GLOBE_CENTER);

      markers.forEach((marker) => {
        const isSelected = marker.circuitId === selectedCircuitIdRef.current;
        const isHovered = marker.circuitId === hoveredCircuitIdRef.current;
        const isVisible = marker.showInOverview || cameraDistance <= marker.visibleAtOrBelowDistance || isSelected;
        const pulse = 0.5 + Math.sin(elapsed * 2.2 + marker.phase) * 0.5;
        const markerScale = isSelected
          ? 1.18 + pulse * 0.12
          : isHovered
            ? 1.02 + pulse * 0.05
            : 0.9 + pulse * 0.04;
        const haloOpacity = isSelected ? 0.22 + pulse * 0.1 : 0.08 + pulse * 0.05;
        const ringOpacity = isSelected ? 0.42 + pulse * 0.16 : 0.18 + pulse * 0.08;
        const coreScale = isHovered ? marker.coreBaseScale * 1.28 : marker.coreBaseScale;

        marker.group.visible = isVisible;
        marker.hitArea.visible = isVisible;

        if (!isVisible) {
          return;
        }

        marker.group.scale.setScalar(THREE.MathUtils.lerp(0.78, markerScale, easedRevealProgress));
        marker.core.scale.setScalar(coreScale);
        (marker.halo.material as THREE.MeshBasicMaterial).opacity = haloOpacity * easedRevealProgress;
        (marker.ring.material as THREE.MeshBasicMaterial).opacity = ringOpacity * easedRevealProgress;
        (marker.core.material as THREE.SpriteMaterial).opacity =
          (isSelected ? 1 : 0.94) * easedRevealProgress;
      });

      if (isPresentationReady || revealProgress > 0.01) {
        arcs.forEach((arc) => {
          const pulse = 0.5 + Math.sin(elapsed * 1.8 + arc.phase) * 0.5;
          arc.coreMaterial.opacity =
            (0.78 + pulse * (0.24 + arc.intensity * 0.16)) * easedRevealProgress;
          arc.glowMaterial.opacity =
            (0.18 + pulse * (0.16 + arc.intensity * 0.1)) * easedRevealProgress;
        });
      }

      auraRing.rotation.z += 0.0012;
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", updateRendererSize);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      renderer.domElement.removeEventListener("click", handleClick);
      controls.removeEventListener("start", handleControlStart);
      controls.removeEventListener("end", handleControlEnd);
      controls.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [circuits, onSelectCircuit, presentationPhase]);

  useEffect(() => {
    if (!selectedCircuitId) {
      pendingCameraGoalRef.current = null;
      return;
    }

    const circuit = circuits.find((c) => c.id === selectedCircuitId);

    if (!circuit) {
      return;
    }

    focusCameraRef.current(circuit.latitude, circuit.longitude, CIRCUIT_FOCUS_DISTANCE);
  }, [selectedCircuitId, circuits]);

  const handleResetView = () => {
    focusCameraRef.current(INITIAL_FOCUS.latitude, INITIAL_FOCUS.longitude, INITIAL_FOCUS.distance);
  };

  return (
    <div className="relative h-screen min-h-screen w-full overflow-hidden bg-[#02050a]">
      <div className="absolute inset-0 h-full w-full" style={{ transform: "translate(-49%, -50%)" }}>
        <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(225,255,248,0.16),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(112,255,225,0.08),transparent_22%),linear-gradient(180deg,rgba(1,3,8,0.08),rgba(1,3,8,0.46))]" />

      {presentationPhase === "revealed" ? (
        <div className="absolute bottom-5 right-4 z-30 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
          <div className="rounded-full border border-white/8 bg-black/28 px-3 py-2 text-[10px] tracking-[0.16em] text-white/58 backdrop-blur-md">
            {copy.flylineDisclaimer}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setIsArcVisible((current) => !current)}
              className="rounded-full border border-white/8 bg-black/28 px-3 py-2 text-[10px] tracking-[0.22em] text-white/46 backdrop-blur-md transition duration-300 hover:border-white/16 hover:bg-black/34 hover:text-white/78"
            >
              {isArcVisible ? copy.flylinesOn : copy.flylinesOff}
            </button>

            <button
              type="button"
              onClick={() => setIsAutoSpinEnabled((current) => !current)}
              className="rounded-full border border-white/8 bg-black/28 px-3 py-2 text-[10px] tracking-[0.22em] text-white/46 backdrop-blur-md transition duration-300 hover:border-white/16 hover:bg-black/34 hover:text-white/78"
            >
              {isAutoSpinEnabled ? copy.autoRotateOn : copy.autoRotateOff}
            </button>

            <button
              type="button"
              onClick={handleResetView}
              className="rounded-full border border-white/8 bg-black/28 px-3 py-2 text-[10px] tracking-[0.22em] text-white/46 backdrop-blur-md transition duration-300 hover:border-white/16 hover:bg-black/34 hover:text-white/78"
            >
              {copy.resetView}
            </button>
          </div>
        </div>
      ) : null}

      {renderError ? (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 w-[min(92vw,30rem)] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-amber-300/25 bg-black/70 px-6 py-5 text-sm leading-7 text-amber-100 backdrop-blur-2xl">
          {copy.renderError}
          <div className="mt-2 text-xs tracking-[0.2em] text-amber-200/70">
            {copy.rendererLabel} / {renderError}
          </div>
        </div>
      ) : null}
    </div>
  );
}
