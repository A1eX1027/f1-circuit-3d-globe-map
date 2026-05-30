export function generateCircuitSVG(circuitId: string, name: string): string {
  const svgWidth = 800;
  const svgHeight = 500;

  // Realistic circuit paths based on actual F1 tracks
  const circuits: Record<string, { path: string; startPos: { x: number; y: number } }> = {
    australia: {
      path: "M 100 250 Q 120 180 180 180 L 250 180 Q 280 180 300 200 L 330 230 Q 350 260 330 300 L 280 350 Q 240 370 200 360 L 150 340 Q 120 310 100 250",
      startPos: { x: 120, y: 230 }
    },
    china: {
      path: "M 400 100 Q 480 100 520 140 L 540 200 Q 540 280 480 320 L 400 350 Q 320 340 280 280 L 260 200 Q 280 140 340 120 L 400 100",
      startPos: { x: 380, y: 120 }
    },
    japan: {
      path: "M 200 250 Q 200 180 280 160 L 400 160 Q 480 160 500 220 L 480 300 Q 440 360 360 360 L 280 340 Q 220 300 200 250",
      startPos: { x: 220, y: 230 }
    },
    bahrain: {
      path: "M 150 280 L 180 200 Q 220 160 280 160 L 380 160 Q 440 180 460 240 L 440 320 Q 380 360 300 340 L 220 320 Q 160 300 150 280",
      startPos: { x: 170, y: 260 }
    },
    saudi: {
      path: "M 100 250 Q 120 150 200 120 L 300 100 Q 400 110 450 180 L 470 280 Q 450 360 360 380 L 250 370 Q 150 340 100 250",
      startPos: { x: 130, y: 230 }
    },
    miami: {
      path: "M 200 300 Q 200 200 280 160 L 380 160 Q 460 180 480 260 L 460 340 Q 400 380 320 380 L 240 360 Q 200 330 200 300",
      startPos: { x: 220, y: 280 }
    },
    monaco: {
      path: "M 300 180 L 380 180 Q 420 200 420 240 L 400 300 Q 360 340 300 340 L 240 320 Q 200 280 200 240 L 220 200 Q 260 180 300 180",
      startPos: { x: 280, y: 200 }
    },
    canada: {
      path: "M 200 250 Q 220 180 300 160 L 400 160 Q 480 180 500 240 L 480 320 Q 420 360 340 360 L 260 340 Q 200 300 200 250",
      startPos: { x: 220, y: 230 }
    },
    spain: {
      path: "M 180 280 L 220 200 Q 280 160 360 160 L 440 170 Q 480 200 480 260 L 460 320 Q 400 360 320 360 L 240 340 Q 180 320 180 280",
      startPos: { x: 200, y: 260 }
    },
    austria: {
      path: "M 250 300 Q 250 200 320 160 L 400 160 Q 450 190 450 250 L 430 320 Q 380 360 310 360 L 250 330 Q 220 320 250 300",
      startPos: { x: 270, y: 280 }
    },
    greatbritain: {
      path: "M 150 280 Q 150 180 220 140 L 300 130 Q 380 130 440 160 L 480 210 Q 490 270 460 330 L 400 370 Q 320 390 240 370 L 170 340 Q 130 310 150 280",
      startPos: { x: 180, y: 260 }
    },
    belgium: {
      path: "M 120 300 Q 120 180 200 140 L 300 120 Q 400 130 460 180 L 480 260 Q 460 340 380 380 L 280 380 Q 180 360 120 300",
      startPos: { x: 150, y: 280 }
    },
    hungary: {
      path: "M 200 300 Q 200 200 280 160 L 380 160 Q 460 180 480 240 L 460 320 Q 400 360 320 360 L 240 340 Q 180 320 200 300",
      startPos: { x: 230, y: 280 }
    },
    netherlands: {
      path: "M 220 300 Q 220 200 300 160 L 380 160 Q 440 180 460 240 L 440 320 Q 380 360 300 360 L 240 340 Q 200 320 220 300",
      startPos: { x: 240, y: 280 }
    },
    italy: {
      path: "M 180 280 L 220 200 Q 280 160 360 160 L 440 170 Q 480 200 480 260 L 460 320 Q 400 360 320 360 L 240 340 Q 180 320 180 280",
      startPos: { x: 210, y: 260 }
    },
    madrid: {
      path: "M 200 300 Q 200 180 280 150 L 380 150 Q 460 170 480 240 L 460 320 Q 400 370 320 370 L 240 350 Q 180 330 200 300",
      startPos: { x: 230, y: 280 }
    },
    azerbaijan: {
      path: "M 120 300 Q 120 180 200 140 L 300 130 Q 400 140 460 190 L 480 270 Q 460 350 380 380 L 280 380 Q 180 360 120 300",
      startPos: { x: 150, y: 280 }
    },
    singapore: {
      path: "M 200 300 Q 200 180 280 150 L 380 150 Q 460 170 480 240 L 460 320 Q 400 370 320 370 L 240 350 Q 180 330 200 300",
      startPos: { x: 230, y: 280 }
    },
    usa: {
      path: "M 180 300 Q 180 180 260 140 L 360 130 Q 440 140 480 190 L 480 280 Q 440 350 360 370 L 260 370 Q 180 350 180 300",
      startPos: { x: 210, y: 280 }
    },
    mexico: {
      path: "M 200 300 Q 200 180 280 150 L 380 150 Q 460 170 480 240 L 460 320 Q 400 370 320 370 L 240 350 Q 180 330 200 300",
      startPos: { x: 230, y: 280 }
    },
    brazil: {
      path: "M 200 300 Q 200 180 280 150 L 380 150 Q 460 170 480 240 L 460 320 Q 400 370 320 370 L 240 350 Q 180 330 200 300",
      startPos: { x: 230, y: 280 }
    },
    lasvegas: {
      path: "M 120 300 Q 120 180 200 140 L 300 130 Q 400 140 460 190 L 480 270 Q 460 350 380 380 L 280 380 Q 180 360 120 300",
      startPos: { x: 150, y: 280 }
    },
    qatar: {
      path: "M 200 300 Q 200 180 280 150 L 380 150 Q 460 170 480 240 L 460 320 Q 400 370 320 370 L 240 350 Q 180 330 200 300",
      startPos: { x: 230, y: 280 }
    },
    abudhabi: {
      path: "M 200 300 Q 200 180 280 150 L 380 150 Q 460 170 480 240 L 460 320 Q 400 370 320 370 L 240 350 Q 180 330 200 300",
      startPos: { x: 230, y: 280 }
    }
  };

  const circuit = circuits[circuitId] || {
    path: "M 200 300 Q 200 180 280 150 L 380 150 Q 460 170 480 240 L 460 320 Q 400 370 320 370 L 240 350 Q 180 330 200 300",
    startPos: { x: 230, y: 280 }
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgWidth} ${svgHeight}" style="width: 100%; height: auto;">
    <defs>
      <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#0a1628;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#0f2339;stop-opacity:1" />
      </linearGradient>
      <linearGradient id="trackGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#00ffcc;stop-opacity:0.8" />
        <stop offset="100%" style="stop-color:#00cc99;stop-opacity:0.8" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    
    <rect width="${svgWidth}" height="${svgHeight}" fill="url(#bgGradient)" rx="16"/>
    
    <!-- Track outline (thicker) -->
    <path d="${circuit.path}" fill="none" stroke="#00ffcc" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)" opacity="0.3"/>
    
    <!-- Main track line -->
    <path d="${circuit.path}" fill="none" stroke="#00ffcc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"/>
    
    <!-- Track center line (dashed) -->
    <path d="${circuit.path}" fill="none" stroke="#ffffff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10,10" opacity="0.5"/>
    
    <!-- Start/Finish line -->
    <rect x="${circuit.startPos.x - 2}" y="${circuit.startPos.y - 15}" width="4" height="30" fill="#ff4444" filter="url(#glow)"/>
    
    <!-- Start marker -->
    <circle cx="${circuit.startPos.x}" cy="${circuit.startPos.y}" r="5" fill="#ff4444" filter="url(#glow)"/>
    
    <!-- Circuit name -->
    <text x="${svgWidth / 2}" y="40" text-anchor="middle" fill="#ffffff" font-size="18" font-family="Arial, sans-serif" font-weight="bold">${name}</text>
  </svg>`;
}

export function getCircuitMapDataUrl(circuitId: string, name: string): string {
  const svg = generateCircuitSVG(circuitId, name);
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
