export const PINK = "#ff4fcf";
export const WHITE = "#f4f4f6";
export const DIM = "#8b8b96";
const COLORS = [PINK, "#ffc247", "#5fd3ff"];

/** A canvas that is drawn on in character cells, like a terminal */
export class Terminal {
  columns = 0;
  rows = 0;
  private readonly context: CanvasRenderingContext2D;
  private readonly cellHeight: number;
  private left = 0;
  private top = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly cellWidth: number,
  ) {
    this.context = canvas.getContext("2d")!;
    this.cellHeight = Math.round(cellWidth * 1.85);
  }

  /** Fits the grid to the canvas and empties it. Call this before drawing each frame. */
  clear() {
    const { canvas, context, cellWidth, cellHeight } = this;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
    }
    this.columns = Math.floor(width / cellWidth);
    this.rows = Math.floor(height / cellHeight);
    this.left = (width - this.columns * cellWidth) / 2;
    this.top = (height - this.rows * cellHeight) / 2;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.clearRect(0, 0, width, height);
    // Monospace characters are about 0.6em wide
    context.font = `500 ${cellWidth / 0.6}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    context.textAlign = "center";
    context.textBaseline = "middle";
  }

  put(column: number, row: number, character: string, color: string, opacity = 1) {
    const x = Math.round(column);
    const y = Math.round(row);
    if (character === " " || x < 0 || y < 0 || x >= this.columns || y >= this.rows) return;
    const { context, cellWidth, cellHeight } = this;
    context.globalAlpha = opacity;
    context.fillStyle = color;
    if (character === "█") {
      // Drawn as a rectangle, because fonts leave gaps between block characters
      context.fillRect(
        this.left + x * cellWidth,
        this.top + y * cellHeight,
        cellWidth + 0.5,
        cellHeight + 0.5,
      );
    } else {
      context.fillText(
        character,
        this.left + (x + 0.5) * cellWidth,
        this.top + (y + 0.5) * cellHeight,
      );
    }
  }

  write(column: number, row: number, text: string, color: string) {
    [...text].forEach((character, i) => this.put(column + i, row, character, color));
  }

  writeCentered(row: number, text: string, color: string) {
    this.write(Math.round((this.columns - text.length) / 2), row, text, color);
  }
}

// 5 by 7 pixels for each digit
const DIGITS = [
  "01110 10001 10011 10101 11001 10001 01110",
  "00100 01100 00100 00100 00100 00100 01110",
  "01110 10001 00001 00110 01000 10000 11111",
  "11110 00001 00001 01110 00001 00001 11110",
  "00010 00110 01010 10010 11111 00010 00010",
  "11111 10000 11110 00001 00001 10001 01110",
  "00110 01000 10000 11110 10001 10001 01110",
  "11111 00001 00010 00100 01000 01000 01000",
  "01110 10001 10001 01110 10001 10001 01110",
  "01110 10001 10001 01111 00001 00010 01100",
].map((digit) => digit.split(" "));

type DigitStyle = "plain" | "accent" | "scrambled";

/** Draws a number in the middle of the terminal and returns the row below it */
export function drawNumber(
  terminal: Terminal,
  text: string,
  styleOf: (index: number) => DigitStyle = () => "plain",
) {
  // On a phone, four digits only fit at a smaller size
  const compact = text.length * 18 > terminal.columns;
  const pixelWidth = compact ? 2 : 3;
  const pixelHeight = compact ? 1 : 2;
  const gap = compact ? 1 : 3;
  const digitWidth = 5 * pixelWidth;
  const left = Math.round(
    (terminal.columns - text.length * digitWidth - (text.length - 1) * gap) / 2,
  );
  const top = Math.round((terminal.rows - 7 * pixelHeight) / 2) - 1;

  [...text].forEach((digit, index) => {
    const style = styleOf(index);
    for (let y = 0; y < 7 * pixelHeight; y++) {
      for (let x = 0; x < digitWidth; x++) {
        const column = left + index * (digitWidth + gap) + x;
        if (style === "scrambled") {
          if (Math.random() < 0.55) {
            const noise = "01/\\<>#%&*"[Math.floor(Math.random() * 10)];
            terminal.put(column, top + y, noise, COLORS[Math.floor(Math.random() * 3)]);
          }
        } else if (
          DIGITS[Number(digit)][Math.floor(y / pixelHeight)][Math.floor(x / pixelWidth)] === "1"
        ) {
          terminal.put(column, top + y, "█", style === "accent" ? PINK : WHITE);
        }
      }
    }
  });
  return top + 7 * pixelHeight;
}

interface Rocket {
  x: number;
  y: number;
  target: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  color: string;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

interface Show {
  /** Shortest and longest time between launches, in seconds */
  every: [number, number];
  /** Highest and lowest point where a rocket bursts, as a share of the height */
  height: [number, number];
  /** Rows a rocket climbs in a second, as a share of the height */
  climb: number;
  /** Rows a spark flies in a second */
  speed: number;
  sparks: number;
  /** Shortest and longest life of a spark, in seconds */
  life: [number, number];
  /** Color of a spark just after the burst. Leave it out where white would not show. */
  flash?: string;
}

export const SHOWS = {
  midnight: {
    every: [0.1, 0.35],
    height: [0.08, 0.5],
    climb: 1.1,
    speed: 20,
    sparks: 54,
    life: [1.1, 1.8],
    flash: WHITE,
  },
  topBar: {
    every: [0.5, 1.3],
    height: [0.2, 0.5],
    climb: 3,
    speed: 7,
    sparks: 14,
    life: [1.1, 1.1],
    flash: WHITE,
  },
  page: {
    every: [1.2, 3.5],
    height: [0.1, 0.6],
    climb: 0.7,
    speed: 16,
    sparks: 48,
    life: [1.4, 2.2],
  },
} satisfies Record<string, Show>;

/** Fireworks made of characters */
export class Fireworks {
  private rockets: Rocket[] = [];
  private sparks: Spark[] = [];
  private untilLaunch = 0;

  constructor(private readonly show: Show) {}

  draw(terminal: Terminal, seconds: number, launching: boolean) {
    const { show } = this;
    const { columns, rows } = terminal;

    this.untilLaunch -= seconds;
    if (launching && this.untilLaunch < 0) {
      this.untilLaunch = between(...show.every);
      this.rockets.push({
        x: between(0.06, 0.94) * columns,
        y: rows,
        target: rows * between(...show.height),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    this.rockets = this.rockets.filter((rocket) => {
      rocket.y -= seconds * rows * show.climb;
      if (rocket.y <= rocket.target) {
        this.burst(rocket, Math.min(show.speed, columns * 0.2));
        return false;
      }
      terminal.put(rocket.x, rocket.y, "|", rocket.color);
      terminal.put(rocket.x, rocket.y + 1, ":", rocket.color, 0.5);
      return true;
    });

    const drag = Math.exp(-2 * seconds);
    this.sparks = this.sparks.filter((spark) => {
      spark.age += seconds;
      const progress = spark.age / spark.life;
      if (progress >= 1) return false;
      spark.vx *= drag;
      spark.vy = spark.vy * drag + 3 * seconds;
      spark.x += spark.vx * seconds;
      spark.y += spark.vy * seconds;
      const character = "**++=:.·"[Math.floor(progress * 8)];
      const color = (progress < 0.12 && show.flash) || spark.color;
      terminal.put(spark.x, spark.y, character, color, 1 - progress * 0.6);
      return true;
    });
  }

  private burst({ x, y, color }: Rocket, speed: number) {
    const { sparks: count, life } = this.show;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI;
      // Three rings
      const velocity = speed * [1, 0.66, 0.33][i % 3] * between(0.85, 1.1);
      // Cells are 1.85 times as tall as they are wide
      const vx = Math.cos(angle) * velocity * 1.85;
      const vy = Math.sin(angle) * velocity;
      this.sparks.push({
        // Starts a little way out, so the first frame is not a solid block
        x: x + vx * 0.08,
        y: y + vy * 0.08,
        vx,
        vy,
        age: 0,
        life: between(...life),
        color,
      });
    }
  }
}
