'use client';

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

const PALETTE_SPECS = {
  azure: {
    base: [0.15, 0.52, 0.98],
    mid: [0.42, 0.72, 1.0],
    cloud: [0.95, 0.97, 1.0],
    accent: [0.92, 0.64, 0.94],
    seed: 1.37,
    fallbackCss:
      'radial-gradient(120% 100% at 80% 15%, rgba(242,248,255,0.95) 0%, rgba(107,184,255,0.85) 38%, rgba(35,136,255,0.98) 100%)',
  },
  rose: {
    base: [0.84, 0.29, 0.49], // Tuned to match --primary (#d74a7e)
    mid: [0.96, 0.54, 0.7],
    cloud: [1.0, 0.94, 0.96],
    accent: [0.98, 0.85, 0.91],
    seed: 4.19,
    fallbackCss:
      'radial-gradient(120% 100% at 85% 20%, rgba(255,243,245,0.92) 0%, rgba(245,138,178,0.88) 42%, rgba(215,74,126,0.98) 100%)',
  },
  moss: {
    base: [0.47, 0.67, 0.21],
    mid: [0.66, 0.81, 0.39],
    cloud: [0.96, 0.98, 0.91],
    accent: [0.95, 0.91, 0.48],
    seed: 7.83,
    fallbackCss:
      'radial-gradient(120% 100% at 78% 18%, rgba(244,249,232,0.9) 0%, rgba(168,205,98,0.86) 44%, rgba(119,170,54,0.98) 100%)',
  },
  violet: {
    base: [0.43, 0.27, 0.93],
    mid: [0.65, 0.52, 0.98],
    cloud: [0.96, 0.95, 1.0],
    accent: [0.98, 0.65, 0.82],
    seed: 10.61,
    fallbackCss:
      'radial-gradient(120% 100% at 80% 18%, rgba(246,243,255,0.92) 0%, rgba(166,133,250,0.86) 44%, rgba(110,69,237,0.98) 100%)',
  },
  amber: {
    base: [0.92, 0.45, 0.14],
    mid: [0.98, 0.67, 0.34],
    cloud: [1.0, 0.96, 0.9],
    accent: [1.0, 0.86, 0.56],
    seed: 13.45,
    fallbackCss:
      'radial-gradient(120% 100% at 80% 18%, rgba(255,247,235,0.92) 0%, rgba(250,171,87,0.86) 44%, rgba(235,115,36,0.98) 100%)',
  },
};

const PALETTE_ORDER = ['rose', 'azure', 'moss', 'violet', 'amber'];

const DEFAULT_STAT_ITEMS = [
  {
    id: 'progress',
    value: '96',
    suffix: '%',
    description:
      'Returning members report measurable progress toward their longevity goals through physician-guided preventive care.',
    palette: 'rose',
  },
  {
    id: 'findings',
    value: '1 in 6',
    description:
      'Members uncover early, actionable findings across cardiovascular, metabolic, and neurological screenings.',
    palette: 'azure',
  },
  {
    id: 'imaging',
    value: '2 of 3',
    description:
      'Participants who completed advanced cardiac and brain imaging revealed early vascular markers missed by blood work.',
    palette: 'moss',
  },
];

const VERTEX_SHADER_SRC = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `
precision mediump float;

varying vec2 v_uv;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_hover;
uniform vec3 u_baseColor;
uniform vec3 u_midColor;
uniform vec3 u_cloudColor;
uniform vec3 u_accentColor;
uniform float u_seed;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);

  float t = u_time * 0.22;

  vec2 delta = p - m;
  float dist = length(delta);
  float influence = exp(-dist * dist * 5.2) * u_hover;
  float angle = influence * 0.85;
  float s = sin(angle);
  float c = cos(angle);
  vec2 swirled = mat2(c, -s, s, c) * delta + m;
  vec2 flowCoord = mix(p, swirled, 0.65) * 1.85 + vec2(u_seed, u_seed * 0.63);

  vec2 q = vec2(
    fbm(flowCoord + vec2(t * 0.55, -t * 0.35)),
    fbm(flowCoord + vec2(-t * 0.42 + 4.2, t * 0.48 + 1.8))
  );

  vec2 r = vec2(
    fbm(flowCoord + 2.35 * q + vec2(1.7, 9.2) + vec2(t * 0.28, t * 0.18)),
    fbm(flowCoord + 2.35 * q + vec2(8.3, 2.8) + vec2(-t * 0.24, t * 0.31))
  );

  float f = fbm(flowCoord + 2.15 * r);

  vec3 col = mix(u_baseColor, u_midColor, smoothstep(0.18, 0.72, f));

  float cloudMask = smoothstep(0.46, 0.88, f * 0.72 + q.x * 0.42);
  float rightBias = smoothstep(-0.35, 0.85, uv.x * 0.75 + (1.0 - uv.y) * 0.25);
  float finalCloud = clamp(cloudMask * mix(0.42, 0.96, rightBias), 0.0, 0.92);
  col = mix(col, u_cloudColor, finalCloud * 0.82);

  float pointerBloom = exp(-dist * dist * 11.5) * u_hover;
  float caustic = smoothstep(0.35, 0.85, r.x) * pointerBloom;
  col = mix(col, u_accentColor, clamp(pointerBloom * 0.45 + caustic * 0.38, 0.0, 0.72));

  float textGuard = (1.0 - smoothstep(0.0, 0.72, uv.x)) * 0.16;
  col = mix(col, u_baseColor * 0.86, textGuard);

  col = clamp(col, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

const FluidAuraCanvas = ({ palette, isActive, speed, interactive, pointerRef, reducedMotion }) => {
  const canvasRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const spec = PALETTE_SPECS[palette] ?? PALETTE_SPECS.rose;

  const activeRef = useRef(isActive);
  activeRef.current = isActive;

  const speedRef = useRef(speed);
  speedRef.current = speed;

  const interactiveRef = useRef(interactive);
  interactiveRef.current = interactive;

  const reducedMotionRef = useRef(reducedMotion);
  reducedMotionRef.current = reducedMotion;

  const specRef = useRef(spec);
  specRef.current = spec;

  const glStateRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setWebglFailed(true);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      setWebglFailed(true);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const state = {
      gl,
      program,
      buffer,
      uTime: gl.getUniformLocation(program, 'u_time'),
      uRes: gl.getUniformLocation(program, 'u_resolution'),
      uMouse: gl.getUniformLocation(program, 'u_mouse'),
      uHover: gl.getUniformLocation(program, 'u_hover'),
      uBase: gl.getUniformLocation(program, 'u_baseColor'),
      uMid: gl.getUniformLocation(program, 'u_midColor'),
      uCloud: gl.getUniformLocation(program, 'u_cloudColor'),
      uAccent: gl.getUniformLocation(program, 'u_accentColor'),
      uSeed: gl.getUniformLocation(program, 'u_seed'),
      smoothMouseX: 0.72,
      smoothMouseY: 0.68,
      smoothHover: 0,
      elapsed: 0,
      lastTs: 0,
      rafId: null,
      fadeOutDeadline: 0,
      renderSingleFrame: () => {},
      startLoop: () => {},
    };

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * 0.75;
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const drawFrame = () => {
      syncCanvasSize();
      const currentSpec = specRef.current;
      gl.useProgram(program);
      gl.uniform1f(state.uTime, state.elapsed);
      gl.uniform2f(state.uRes, canvas.width, canvas.height);
      gl.uniform2f(state.uMouse, state.smoothMouseX, state.smoothMouseY);
      gl.uniform1f(state.uHover, state.smoothHover);
      gl.uniform3fv(state.uBase, currentSpec.base);
      gl.uniform3fv(state.uMid, currentSpec.mid);
      gl.uniform3fv(state.uCloud, currentSpec.cloud);
      gl.uniform3fv(state.uAccent, currentSpec.accent);
      gl.uniform1f(state.uSeed, currentSpec.seed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    state.renderSingleFrame = drawFrame;

    const tick = (now) => {
      if (state.lastTs === 0) state.lastTs = now;
      const dt = Math.min((now - state.lastTs) / 1000, 0.05);
      state.lastTs = now;

      if (!reducedMotionRef.current) {
        state.elapsed += dt * Math.max(0.1, speedRef.current);
      }

      const pointer = pointerRef.current;
      const targetX = interactiveRef.current && pointer.inside ? pointer.x : 0.72;
      const targetY = interactiveRef.current && pointer.inside ? pointer.y : 0.68;
      const targetHover = interactiveRef.current && activeRef.current && pointer.inside ? 1.0 : 0.0;

      const lerpFactor = 1 - Math.exp(-dt * 7.5);
      state.smoothMouseX += (targetX - state.smoothMouseX) * lerpFactor;
      state.smoothMouseY += (targetY - state.smoothMouseY) * lerpFactor;
      state.smoothHover += (targetHover - state.smoothHover) * lerpFactor;

      drawFrame();

      const shouldContinue =
        !reducedMotionRef.current &&
        (activeRef.current || now < state.fadeOutDeadline || state.smoothHover > 0.01);

      if (shouldContinue) {
        state.rafId = window.requestAnimationFrame(tick);
      } else {
        state.rafId = null;
        state.lastTs = 0;
      }
    };

    state.startLoop = () => {
      if (reducedMotionRef.current) {
        state.smoothHover = 0;
        drawFrame();
        return;
      }
      if (state.rafId === null) {
        state.lastTs = 0;
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    glStateRef.current = state;
    drawFrame();

    if (activeRef.current && !reducedMotionRef.current) {
      state.startLoop();
    }

    const resizeObserver = new ResizeObserver(() => {
      if (state.rafId === null) {
        drawFrame();
      }
    });
    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
      if (state.rafId !== null) {
        window.cancelAnimationFrame(state.rafId);
      }
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      glStateRef.current = null;
    };
  }, [pointerRef]);

  useEffect(() => {
    const state = glStateRef.current;
    if (!state) return;

    if (isActive) {
      state.fadeOutDeadline = performance.now() + 700;
      state.startLoop();
    } else {
      state.fadeOutDeadline = performance.now() + 650;
      if (reducedMotion) {
        state.renderSingleFrame();
      }
    }
  }, [isActive, palette, speed, interactive, reducedMotion]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isActive ? 'opacity-100' : 'opacity-0',
        )}
        style={{ background: spec.fallbackCss }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        isActive ? 'opacity-100' : 'opacity-0',
      )}
    />
  );
};

const FluidStatCard = ({
  item,
  index,
  palette,
  isActive,
  speed,
  interactive,
  reducedMotion,
  onActivate,
  onDeactivate,
  onTogglePin,
}) => {
  const pointerRef = useRef({
    x: 0.72,
    y: 0.68,
    inside: false,
  });

  const handlePointerMove = useCallback(
    (e) => {
      if (!interactive) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
      pointerRef.current.x = x;
      pointerRef.current.y = y;
      pointerRef.current.inside = true;
    },
    [interactive],
  );

  const handlePointerEnter = useCallback(
    (e) => {
      if (e.pointerType === 'touch') return;
      handlePointerMove(e);
      onActivate(index);
    },
    [handlePointerMove, index, onActivate],
  );

  const handlePointerLeave = useCallback(
    (e) => {
      if (e.pointerType === 'touch') return;
      pointerRef.current.inside = false;
      onDeactivate(index);
    },
    [index, onDeactivate],
  );

  const handlePointerUp = useCallback(
    (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        handlePointerMove(e);
        onTogglePin(index);
      }
    },
    [handlePointerMove, index, onTogglePin],
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onTogglePin(index);
      }
    },
    [index, onTogglePin],
  );

  return (
    <motion.article
      role="listitem"
      tabIndex={0}
      aria-label={`${item.value}${item.suffix ?? ''}: ${item.description}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerUp={handlePointerUp}
      onFocus={() => onActivate(index)}
      onBlur={() => onDeactivate(index)}
      onKeyDown={handleKeyDown}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex min-h-72.5 cursor-pointer flex-col justify-between overflow-hidden rounded-(--radius) bg-muted p-7 outline-none select-none focus-visible:z-10 sm:min-h-85 sm:p-8 lg:min-h-93 lg:p-9"
    >
      <FluidAuraCanvas
        palette={palette}
        isActive={isActive}
        speed={speed}
        interactive={interactive}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />

      <div className="relative z-10 flex items-start">
        <span
          className={cn(
            'text-[3.1rem] leading-[0.98] font-medium tracking-[-0.035em] tabular-nums transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[3.5rem] lg:text-[4rem]',
            isActive ? 'text-white' : 'text-foreground',
          )}
        >
          {item.value}
        </span>
        {item.suffix ? (
          <span
            className={cn(
              'mt-1 ml-1.5 text-[1.35rem] leading-none font-medium tracking-normal transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[1.5rem] lg:text-[1.65rem]',
              isActive ? 'text-white/95' : 'text-foreground',
            )}
          >
            {item.suffix}
          </span>
        ) : null}
      </div>

      <p
        className={cn(
          'relative z-10 max-w-[30ch] text-sm leading-relaxed transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[15px]',
          isActive ? 'text-white/95' : 'text-muted-foreground',
        )}
      >
        {item.description}
      </p>
    </motion.article>
  );
};

export const Block_10 = React.forwardRef(function FluidAuraStats(
  {
    items = DEFAULT_STAT_ITEMS,
    speed = 1,
    interactive = true,
    defaultActiveIndex = -1,
    className,
    ...rest
  },
  ref,
) {
  const rawId = useId();
  const headingId = useMemo(
    () => `fluid-aura-stats-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`,
    [rawId],
  );
  const reducedMotion = useReducedMotion() ?? false;

  const clampedDefault =
    typeof defaultActiveIndex === 'number' &&
    defaultActiveIndex >= 0 &&
    defaultActiveIndex < items.length
      ? Math.floor(defaultActiveIndex)
      : -1;

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pinnedIndex, setPinnedIndex] = useState(clampedDefault);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPinnedIndex(clampedDefault);
  }, [clampedDefault]);

  const handleActivate = useCallback((index) => {
    setHoveredIndex(index);
  }, []);

  const handleDeactivate = useCallback((index) => {
    setHoveredIndex((prev) => (prev === index ? null : prev));
  }, []);

  const handleTogglePin = useCallback((index) => {
    setPinnedIndex((prev) => (prev === index ? -1 : index));
  }, []);

  const activeIndex = hoveredIndex !== null ? hoveredIndex : pinnedIndex;

  const colClass =
    items.length === 1
      ? 'grid-cols-1'
      : items.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : items.length === 4
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-1 md:grid-cols-3';

  return (
    <section
      ref={ref}
      aria-labelledby={headingId}
      className={cn('section-padding bg-background text-foreground', className)}
      {...rest}
    >
      <div className="content-container">
        <h2 id={headingId} className="sr-only">
          Key impact metrics
        </h2>
        <div role="list" className={cn('grid gap-4 sm:gap-5', colClass)}>
          {items.map((item, idx) => {
            const palette =
              item.palette && item.palette in PALETTE_SPECS
                ? item.palette
                : PALETTE_ORDER[idx % PALETTE_ORDER.length];
            const isActive = activeIndex === idx;

            return (
              <FluidStatCard
                key={item.id ?? `${item.value}-${idx}`}
                item={item}
                index={idx}
                palette={palette}
                isActive={isActive}
                speed={speed}
                interactive={interactive}
                reducedMotion={reducedMotion}
                onActivate={handleActivate}
                onDeactivate={handleDeactivate}
                onTogglePin={handleTogglePin}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
});

export function FluidAuraStatsDemo(props) {
  const speed =
    typeof props?.speed === 'number' && Number.isFinite(props.speed)
      ? Math.min(3, Math.max(0.2, props.speed))
      : 1;

  const defaultActiveIndex =
    typeof props?.defaultActiveIndex === 'number' && Number.isFinite(props.defaultActiveIndex)
      ? Math.min(2, Math.max(-1, Math.round(props.defaultActiveIndex)))
      : -1;

  return (
    <FluidAuraStats
      speed={speed}
      interactive={props?.interactive !== false}
      defaultActiveIndex={defaultActiveIndex}
    />
  );
}
