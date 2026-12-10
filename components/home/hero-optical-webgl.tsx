"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

/**
 * Pure architectural Fluted Glass WebGL shader:
 * crisp cylindrical glass ridges with real normal refraction, clean specular
 * catchlights, and zero opaque fog, blur, or grain noise.
 */
const FRAG_SRC = `
precision highp float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_pointer;
uniform float u_dark;

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 ptr = (u_pointer - 0.5) * 0.35;
  float t = u_time * 0.32;

  // Aspect-locked cylindrical glass flutes
  float fluteCount = 28.0 * aspect;
  float phase = fract(uv.x * fluteCount) * 2.0 - 1.0; // -1..1 across each flute
  float nx = phase;
  float nz = sqrt(max(0.02, 1.0 - nx * nx * 0.85));

  // Crisp optical refraction across each flute
  vec2 refr = vec2(nx * 0.045, 0.0) - ptr * 0.25;
  float sweep = sin((p.x + refr.x) * 2.4 - t) * 0.5 + 0.5;
  float diag = sin((p.x + p.y * 0.65 + refr.x) * 3.1 + t * 0.7) * 0.5 + 0.5;

  // Sharp glass specular catchlight on flute crest + subtle Fresnel rim
  float spec = pow(max(0.0, nz), 18.0) * (0.45 + 0.55 * sweep);
  float edgeRim = pow(abs(nx), 4.0);

  if (u_dark > 0.5) {
    // Deep obsidian & titanium-slate clear fluted glass
    vec3 base = mix(vec3(0.035, 0.04, 0.05), vec3(0.075, 0.088, 0.115), sweep * 0.7 + diag * 0.3);
    vec3 prism = vec3(0.72, 0.80, 0.94) * spec * 0.24;
    vec3 rim = vec3(0.32, 0.38, 0.48) * edgeRim * 0.16;
    vec3 col = base + prism + rim;
    gl_FragColor = vec4(col, 1.0);
  } else {
    // Crystal-clear architectural fluted glass on pure studio white-platinum
    vec3 base = mix(vec3(0.955, 0.965, 0.985), vec3(0.89, 0.925, 0.975), sweep * 0.65 + diag * 0.35);
    vec3 grooveShadow = vec3(0.055, 0.07, 0.105) * edgeRim * 0.55;
    vec3 crystalHighlight = vec3(1.0, 1.0, 1.0) * spec * 0.28;
    vec3 col = clamp(base - grooveShadow + crystalHighlight, 0.0, 1.0);
    gl_FragColor = vec4(col, 1.0);
  }
}
`;

export interface HeroOpticalWebGLProps {
  dark: boolean;
  pointerX: number;
  pointerY: number;
  className?: string;
}

/**
 * Custom WebGL Fluted Glass background for the entry hero.
 */
export function HeroOpticalWebGL({
  dark,
  pointerX,
  pointerY,
  className = "",
}: HeroOpticalWebGLProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const [fallback, setFallback] = useState(false);
  const stateRef = useRef({ dark, pointerX, pointerY, prefersReduced });
  stateRef.current = { dark, pointerX, pointerY, prefersReduced };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", { antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      gl = null;
    }
    if (!gl) {
      setFallback(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl!.createShader(type);
      if (!sh) return null;
      gl!.shaderSource(sh, src);
      gl!.compileShader(sh);
      if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uPtr = gl.getUniformLocation(prog, "u_pointer");
    const uDark = gl.getUniformLocation(prog, "u_dark");

    let raf = 0;
    const start = performance.now();

    const render = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      gl!.viewport(0, 0, w, h);
      gl!.useProgram(prog);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, buf);
      gl!.enableVertexAttribArray(aPos);
      gl!.vertexAttribPointer(aPos, 2, gl!.FLOAT, false, 0, 0);

      const { dark: isDark, pointerX: px, pointerY: py, prefersReduced: reduced } = stateRef.current;
      const elapsed = reduced ? 1.2 : (now - start) / 1000;

      gl!.uniform1f(uTime, elapsed);
      gl!.uniform2f(uRes, w, h);
      gl!.uniform2f(uPtr, px + 0.5, 0.5 - py);
      gl!.uniform1f(uDark, isDark ? 1 : 0);

      gl!.drawArrays(gl!.TRIANGLES, 0, 6);

      if (!reduced) {
        raf = window.requestAnimationFrame(render);
      }
    };

    raf = window.requestAnimationFrame(render);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      gl?.deleteBuffer(buf);
      gl?.deleteProgram(prog);
      gl?.deleteShader(vs);
      gl?.deleteShader(fs);
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        data-hero-shader="fluted-glass"
        style={{
          backgroundImage: dark
            ? "repeating-linear-gradient(90deg, rgba(15,18,24,0.98) 0px, rgba(36,42,54,0.92) 14px, rgba(12,14,18,0.98) 28px)"
            : "repeating-linear-gradient(90deg, rgba(226,232,240,0.65) 0px, rgba(255,255,255,0.95) 14px, rgba(219,228,240,0.7) 28px)",
        }}
        className={`pointer-events-none absolute inset-0 ${className}`.trim()}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-hero-shader="fluted-glass"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
    />
  );
}
