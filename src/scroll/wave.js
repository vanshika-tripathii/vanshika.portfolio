// The path of the big brush stroke. Shared by the art generator and the moving brush.
export const WAVE = { width: 2400, height: 560 }
export const waveY = (t) => 280 - Math.sin(t * Math.PI * 3) * (120 + 50 * t)
