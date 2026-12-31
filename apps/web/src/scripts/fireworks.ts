interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  color: string;
  /** A rocket bursts into sparks when its life ends */
  rocket: boolean;
}

const GRAVITY = 260;
const SPARKS = 110;

/** Launches fireworks for `duration` ms, then lets the last ones burn out. Returns a stop function. */
export function startFireworks(canvas: HTMLCanvasElement, colors: string[], duration: number) {
  const context = canvas.getContext("2d")!;
  const start = performance.now();
  let sparks: Spark[] = [];
  let previous = start;
  let nextLaunch = start;
  let frame = 0;

  function launch(width: number, height: number) {
    const life = 0.7 + Math.random() * 0.4;
    const rise = height * (0.55 + Math.random() * 0.35);
    sparks.push({
      x: width * (0.1 + Math.random() * 0.8),
      y: height,
      vx: (Math.random() - 0.5) * 80,
      // Reaches the height it should burst at just as its life ends
      vy: -(rise / life + (GRAVITY * life) / 2),
      age: 0,
      life,
      color: colors[Math.floor(Math.random() * colors.length)],
      rocket: true,
    });
  }

  function burst({ x, y, color }: Spark, size: number) {
    for (let i = 0; i < SPARKS; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = size * Math.sqrt(Math.random());
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        life: 0.9 + Math.random() * 0.8,
        color,
        rocket: false,
      });
    }
  }

  function draw(now: number) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio, 2);
    const seconds = Math.min((now - previous) / 1000, 0.05);
    previous = now;

    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
    }
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, width, height);
    context.lineCap = "round";
    context.globalCompositeOperation = "lighter";

    if (now >= nextLaunch && now < start + duration) {
      launch(width, height);
      nextLaunch = now + 100 + Math.random() * 220;
    }

    const size = Math.min(420, Math.max(width, height) * 0.4);
    const drag = Math.exp(-1.6 * seconds);
    const current = sparks;
    sparks = [];
    for (const spark of current) {
      spark.age += seconds;
      if (spark.age >= spark.life) {
        if (spark.rocket) burst(spark, size);
        continue;
      }
      spark.vy += GRAVITY * seconds;
      if (!spark.rocket) {
        spark.vx *= drag;
        spark.vy *= drag;
      }
      spark.x += spark.vx * seconds;
      spark.y += spark.vy * seconds;

      context.globalAlpha = spark.rocket ? 0.8 : 1 - (spark.age / spark.life) ** 2;
      context.strokeStyle = spark.color;
      context.lineWidth = spark.rocket ? 2 : 2.5;
      context.beginPath();
      context.moveTo(spark.x - spark.vx * 0.05, spark.y - spark.vy * 0.05);
      context.lineTo(spark.x, spark.y);
      context.stroke();
      sparks.push(spark);
    }

    if (now < start + duration || sparks.length > 0) frame = requestAnimationFrame(draw);
  }

  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, canvas.width, canvas.height);
  };
}
