// 'use client';

// import { useEffect, useRef, useState } from 'react';

// import { cn } from '@/lib/cn';
// import { FRAGMENT_SHADER_SRC, PALETTE_SPECS, VERTEX_SHADER_SRC } from './fluidAura';

// export const FluidAuraCanvas = ({
//   palette,
//   isActive,
//   speed,
//   interactive,
//   pointerRef,
//   reducedMotion,
// }) => {
//   const canvasRef = useRef(null);
//   const [webglFailed, setWebglFailed] = useState(false);

//   const spec = PALETTE_SPECS[palette] ?? PALETTE_SPECS.rose;

//   const activeRef = useRef(isActive);
//   activeRef.current = isActive;

//   const speedRef = useRef(speed);
//   speedRef.current = speed;

//   const interactiveRef = useRef(interactive);
//   interactiveRef.current = interactive;

//   const reducedMotionRef = useRef(reducedMotion);
//   reducedMotionRef.current = reducedMotion;

//   const specRef = useRef(spec);
//   specRef.current = spec;

//   const glStateRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const gl = canvas.getContext('webgl', {
//       alpha: false,
//       antialias: true,
//       depth: false,
//       stencil: false,
//       powerPreference: 'high-performance',
//       preserveDrawingBuffer: false,
//     });

//     if (!gl) {
//       setWebglFailed(true);
//       return;
//     }

//     const compileShader = (type, source) => {
//       const shader = gl.createShader(type);
//       if (!shader) return null;
//       gl.shaderSource(shader, source);
//       gl.compileShader(shader);
//       if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
//         gl.deleteShader(shader);
//         return null;
//       }
//       return shader;
//     };

//     const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
//     const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
//     if (!vs || !fs) {
//       if (vs) gl.deleteShader(vs);
//       if (fs) gl.deleteShader(fs);
//       setWebglFailed(true);
//       return;
//     }

//     const program = gl.createProgram();
//     if (!program) {
//       gl.deleteShader(vs);
//       gl.deleteShader(fs);
//       setWebglFailed(true);
//       return;
//     }

//     gl.attachShader(program, vs);
//     gl.attachShader(program, fs);
//     gl.linkProgram(program);
//     gl.deleteShader(vs);
//     gl.deleteShader(fs);

//     if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
//       gl.deleteProgram(program);
//       setWebglFailed(true);
//       return;
//     }

//     const buffer = gl.createBuffer();
//     if (!buffer) {
//       gl.deleteProgram(program);
//       setWebglFailed(true);
//       return;
//     }

//     gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
//     gl.bufferData(
//       gl.ARRAY_BUFFER,
//       new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
//       gl.STATIC_DRAW,
//     );

//     const posLoc = gl.getAttribLocation(program, 'a_position');
//     gl.enableVertexAttribArray(posLoc);
//     gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

//     const state = {
//       gl,
//       program,
//       buffer,
//       uTime: gl.getUniformLocation(program, 'u_time'),
//       uRes: gl.getUniformLocation(program, 'u_resolution'),
//       uMouse: gl.getUniformLocation(program, 'u_mouse'),
//       uHover: gl.getUniformLocation(program, 'u_hover'),
//       uBase: gl.getUniformLocation(program, 'u_baseColor'),
//       uMid: gl.getUniformLocation(program, 'u_midColor'),
//       uCloud: gl.getUniformLocation(program, 'u_cloudColor'),
//       uAccent: gl.getUniformLocation(program, 'u_accentColor'),
//       uSeed: gl.getUniformLocation(program, 'u_seed'),
//       smoothMouseX: 0.72,
//       smoothMouseY: 0.68,
//       smoothHover: 0,
//       elapsed: 0,
//       lastTs: 0,
//       rafId: null,
//       fadeOutDeadline: 0,
//       renderSingleFrame: () => {},
//       startLoop: () => {},
//     };

//     const syncCanvasSize = () => {
//       const rect = canvas.getBoundingClientRect();
//       const dpr = Math.min(window.devicePixelRatio || 1, 2) * 0.75;
//       const w = Math.max(1, Math.round(rect.width * dpr));
//       const h = Math.max(1, Math.round(rect.height * dpr));
//       if (canvas.width !== w || canvas.height !== h) {
//         canvas.width = w;
//         canvas.height = h;
//       }
//       gl.viewport(0, 0, canvas.width, canvas.height);
//     };

//     const drawFrame = () => {
//       syncCanvasSize();
//       const currentSpec = specRef.current;
//       gl.useProgram(program);
//       gl.uniform1f(state.uTime, state.elapsed);
//       gl.uniform2f(state.uRes, canvas.width, canvas.height);
//       gl.uniform2f(state.uMouse, state.smoothMouseX, state.smoothMouseY);
//       gl.uniform1f(state.uHover, state.smoothHover);
//       gl.uniform3fv(state.uBase, currentSpec.base);
//       gl.uniform3fv(state.uMid, currentSpec.mid);
//       gl.uniform3fv(state.uCloud, currentSpec.cloud);
//       gl.uniform3fv(state.uAccent, currentSpec.accent);
//       gl.uniform1f(state.uSeed, currentSpec.seed);
//       gl.drawArrays(gl.TRIANGLES, 0, 6);
//     };

//     state.renderSingleFrame = drawFrame;

//     const tick = (now) => {
//       if (state.lastTs === 0) state.lastTs = now;
//       const dt = Math.min((now - state.lastTs) / 1000, 0.05);
//       state.lastTs = now;

//       if (!reducedMotionRef.current) {
//         state.elapsed += dt * Math.max(0.1, speedRef.current);
//       }

//       const pointer = pointerRef.current;
//       const targetX = interactiveRef.current && pointer.inside ? pointer.x : 0.72;
//       const targetY = interactiveRef.current && pointer.inside ? pointer.y : 0.68;
//       const targetHover = interactiveRef.current && activeRef.current && pointer.inside ? 1.0 : 0.0;

//       const lerpFactor = 1 - Math.exp(-dt * 7.5);
//       state.smoothMouseX += (targetX - state.smoothMouseX) * lerpFactor;
//       state.smoothMouseY += (targetY - state.smoothMouseY) * lerpFactor;
//       state.smoothHover += (targetHover - state.smoothHover) * lerpFactor;

//       drawFrame();

//       const shouldContinue =
//         !reducedMotionRef.current &&
//         (activeRef.current || now < state.fadeOutDeadline || state.smoothHover > 0.01);

//       if (shouldContinue) {
//         state.rafId = window.requestAnimationFrame(tick);
//       } else {
//         state.rafId = null;
//         state.lastTs = 0;
//       }
//     };

//     state.startLoop = () => {
//       if (reducedMotionRef.current) {
//         state.smoothHover = 0;
//         drawFrame();
//         return;
//       }
//       if (state.rafId === null) {
//         state.lastTs = 0;
//         state.rafId = window.requestAnimationFrame(tick);
//       }
//     };

//     glStateRef.current = state;
//     drawFrame();

//     if (activeRef.current && !reducedMotionRef.current) {
//       state.startLoop();
//     }

//     const resizeObserver = new ResizeObserver(() => {
//       if (state.rafId === null) {
//         drawFrame();
//       }
//     });
//     resizeObserver.observe(canvas);

//     return () => {
//       resizeObserver.disconnect();
//       if (state.rafId !== null) {
//         window.cancelAnimationFrame(state.rafId);
//       }
//       gl.deleteBuffer(buffer);
//       gl.deleteProgram(program);
//       glStateRef.current = null;
//     };
//   }, [pointerRef]);

//   useEffect(() => {
//     const state = glStateRef.current;
//     if (!state) return;

//     if (isActive) {
//       state.fadeOutDeadline = performance.now() + 700;
//       state.startLoop();
//     } else {
//       state.fadeOutDeadline = performance.now() + 650;
//       if (reducedMotion) {
//         state.renderSingleFrame();
//       }
//     }
//   }, [isActive, palette, speed, interactive, reducedMotion]);

//   if (webglFailed) {
//     return (
//       <div
//         aria-hidden="true"
//         className={cn(
//           'pointer-events-none absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
//           isActive ? 'opacity-100' : 'opacity-0',
//         )}
//         style={{ background: spec.fallbackCss }}
//       />
//     );
//   }

//   return (
//     <canvas
//       ref={canvasRef}
//       aria-hidden="true"
//       className={cn(
//         'pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
//         isActive ? 'opacity-100' : 'opacity-0',
//       )}
//     />
//   );
// };
'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/cn';
import { FRAGMENT_SHADER_SRC, PALETTE_SPECS, VERTEX_SHADER_SRC } from './fluidAura';

export const FluidAuraCanvas = ({
  palette,
  isActive,
  speed,
  interactive,
  pointerRef,
  reducedMotion,
}) => {
  const canvasRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const spec = PALETTE_SPECS[palette] ?? PALETTE_SPECS.rose;

  const activeRef = useRef(isActive);
  const speedRef = useRef(speed);
  const interactiveRef = useRef(interactive);
  const reducedMotionRef = useRef(reducedMotion);
  const specRef = useRef(spec);
  const glStateRef = useRef(null);

  useEffect(() => {
    activeRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    interactiveRef.current = interactive;
  }, [interactive]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    specRef.current = spec;
  }, [spec]);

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
