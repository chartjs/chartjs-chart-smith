import {Scale, type FontSpec, type Tick} from 'chart.js';
import {toFont} from 'chart.js/helpers';
import type {SmithScaleArc, SmithPixelPosition as Point, SmithScaleOptions} from './types';

// `this.options` is a resolver: scriptable options come back already resolved
// for the scale's context, so the scale reads them as plain values.
interface ResolvedGrid {
  display: boolean;
  color: string;
  lineWidth: number;
}

interface ResolvedTicks {
  display: boolean;
  color: string;
  font: Partial<FontSpec>;
  padding: number;
}

const R_TICKS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 3.0, 4.0, 5.0, 10.0, 20.0, 50.0];
const X_TICKS = [-50.0, -20.0, -10.0, -5.0, -4.0, -3.0, -2.0, -1.0, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1.0, 2.0, 3.0, 4.0, 5.0, 10.0, 20.0, 50.0];

/**
 * The scale of a Smith chart: the constant resistance circles (real part) and
 * constant reactance arcs (imaginary part), with their labels.
 */
export default class SmithScale extends Scale<SmithScaleOptions> {
  static id = 'smith';

  static defaults = {
    display: true,
    position: 'chartArea',
    ticks: {
      // The label callbacks are functions, not scriptable options. Declared here
      // rather than in `descriptors`, which Chart.js looks up by scale id, not type.
      _scriptable: (name: string) => name !== 'rCallback' && name !== 'xCallback' && name !== 'callback' && name !== 'backdropPadding',
      padding: 5,
      rCallback: (tick: number) => tick.toString(),
      xCallback: (tick: number) => tick.toString() + 'i'
    }
  };

  // Type-only declarations: class fields would be initialized after the
  // Chart.js constructor and are set by the layout methods below instead.
  declare xCenter: number;
  declare yCenter: number;
  declare minDimension: number;
  declare rTicks: number[];
  declare xTicks: number[];
  declare rLabels: string[];
  declare xLabels: string[];
  declare arcs: SmithScaleArc[];
  declare rLabelPoints: Point[];
  declare xLabelPoints: (Point | null)[];

  override setDimensions(): void {
    this.height = this.maxHeight;
    this.width = this.maxWidth;
    this.xCenter = this.left + Math.round(this.width / 2);
    this.yCenter = this.top + Math.round(this.height / 2);

    this.paddingLeft = 0;
    this.paddingTop = 0;
    this.paddingRight = 0;
    this.paddingBottom = 0;
  }

  // The scale has no data limits: the ticks are fixed.
  override determineDataLimits(): void {}

  override buildTicks(): Tick[] {
    this.rTicks = R_TICKS.slice();
    this.xTicks = X_TICKS.slice();

    // The core scale handles no ticks: they are drawn by this scale.
    return [];
  }

  override generateTickLabels(): void {
    const tickOpts = this.options.ticks;
    this.rLabels = this.rTicks.map((tick, index, ticks) => tickOpts.rCallback.call(this, tick, index, ticks));
    this.xLabels = this.xTicks.map((tick, index, ticks) => tickOpts.xCallback.call(this, tick, index, ticks));
  }

  // The labels follow the circles: there is no rotation to calculate.
  override calculateLabelRotation(): void {}

  override fit(): void {
    const tickOpts = this.options.ticks as unknown as ResolvedTicks;
    this.xCenter = (this.left + this.right) / 2;
    this.yCenter = (this.top + this.bottom) / 2;

    if (tickOpts.display) {
      const font = toFont(tickOpts.font);
      const fontSize = font.size;
      this.ctx.font = font.string;

      const xLabelLengths = this.xLabels.map((label) => this.ctx.measureText(label).width);

      // Figure out where these labels will go and, assuming they are drawn there, how far they
      // go outside of the chart area. That is the padding needed on each side.
      this.minDimension = Math.min(this.right - this.left, this.bottom - this.top);

      this.xTicks.forEach((xTick, index) => {
        if (xTick !== 0) {
          const halfDimension = this.minDimension / 2;
          const labelStart = this.getPointPosition(0, xTick);
          const cosPhi = (labelStart.x - this.xCenter) / halfDimension;
          const sinPhi = (labelStart.y - this.yCenter) / halfDimension;
          const labelWidth = xLabelLengths[index] + tickOpts.padding;
          const pts = [{
            x: labelStart.x + (cosPhi * labelWidth) + (sinPhi * fontSize),
            y: labelStart.y + (sinPhi * labelWidth) - (cosPhi * fontSize)
          }, {
            x: labelStart.x + (cosPhi * labelWidth) - (sinPhi * fontSize),
            y: labelStart.y + (sinPhi * labelWidth) + (cosPhi * fontSize)
          }];

          pts.forEach((pt) => {
            this.paddingLeft = Math.max(this.paddingLeft, this.left - pt.x);
            this.paddingTop = Math.max(this.paddingTop, this.top - pt.y);
            this.paddingRight = Math.max(this.paddingRight, pt.x - this.right);
            this.paddingBottom = Math.max(this.paddingBottom, pt.y - this.bottom);
          });
        }
      });
    }

    this.minDimension = Math.min(this.right - this.left - this.paddingLeft - this.paddingRight, this.bottom - this.top - this.paddingBottom - this.paddingTop);

    // Store data about the arcs that we will draw
    this.arcs = [];
    this.rLabelPoints = [];
    this.xLabelPoints = [];

    // How do we draw the circles? From http://care.iitd.ac.in/People/Faculty/bspanwar/crl713/smith_chart_basics.pdf
    // we have that constant resistance circles obey the following
    // Center { r / (1 + r), 0}, Radius = 1 / (1 + r)
    //
    // The center point and radius will need to be scaled based on the size of the canvas
    this.rTicks.forEach((r) => {
      const radius = 1 / (1 + r) * (this.minDimension / 2); // scale for the min dimension
      const x = this.xCenter + ((r / (1 + r)) * (this.minDimension / 2));

      this.arcs.push({
        x,
        y: this.yCenter,
        r: radius,
        s: 0,
        e: 2 * Math.PI,
        cc: false
      });

      this.rLabelPoints.push({
        x: x - radius,
        y: this.yCenter
      });
    });

    this.xTicks.forEach((x) => {
      if (x !== 0) {
        const xRadius = (1 / Math.abs(x)) * (this.minDimension / 2);
        const xCoord = this.xCenter + (this.minDimension / 2); // far right side of the drawing area
        const yCoord = x > 0 ? this.yCenter - xRadius : this.yCenter + xRadius;

        // Ok, these circles are a pain. They need to only be drawn in the region that intersects the
        // resistance == 0 circle. This circle has a radius of 0.5 * this.minDimension and is centered
        // at (xCenter, yCenter). We will solve the intersection in polar coordinates and define the
        // center of our coordinate system as the center of the xCircle, ie (xCoord, yCoord)

        const r0 = Math.sqrt(Math.pow(xCoord - this.xCenter, 2) + Math.pow(yCoord - this.yCenter, 2));
        const phi0 = Math.atan2(this.yCenter - yCoord, this.xCenter - xCoord);

        // A circle with center location r0,phi0 with radius a is defined in polar coordinates by the equation
        // r = r0 * cos(phi - phi0) + sqrt(a^2 - ((r0^2) * sin^2(phi - phi0)))
        // Our xCircle is defined by r = xRadius because of where we defined the 0,0 point
        // Solving the intersection of these equations yields
        // phi = 0.5 * arccos((xRadius^2 - a^2) / (r0^2)) + phi0
        const arccos = Math.acos((Math.pow(xRadius, 2) - Math.pow(this.minDimension / 2, 2)) / Math.pow(r0, 2));
        const phi2 = ((x > 0 ? 0.5 : -0.5) * arccos) + phi0;
        const startAngle = x > 0 ? 0.5 * Math.PI : -0.5 * Math.PI;

        this.arcs.push({
          x: xCoord,
          y: yCoord,
          r: xRadius,
          s: startAngle,
          e: phi2,
          cc: x <= 0
        });

        this.xLabelPoints.push({
          x: xCoord + (Math.cos(phi2) * xRadius),
          y: yCoord + (Math.sin(phi2) * xRadius),
        });
      } else {
        this.xLabelPoints.push(null);
      }
    });
  }

  override draw(): void {
    const {ctx, options} = this;
    const grid = options.grid as unknown as ResolvedGrid;
    const tickOpts = options.ticks as unknown as ResolvedTicks;

    if (!options.display) {
      return;
    }

    ctx.save();
    ctx.strokeStyle = grid.color;
    ctx.lineWidth = grid.lineWidth;

    if (grid.display) {
      // Draw horizontal line for x === 0
      ctx.beginPath();
      ctx.moveTo(this.xCenter - (this.minDimension / 2), this.yCenter);
      ctx.lineTo(this.xCenter + (this.minDimension / 2), this.yCenter);
      ctx.stroke();

      // Draw each of the arcs
      this.arcs.forEach((arc) => {
        ctx.beginPath();
        ctx.arc(arc.x, arc.y, arc.r, arc.s, arc.e, arc.cc);
        ctx.stroke();
      });
    } else {
      // Simply draw a border line
      ctx.beginPath();
      ctx.arc(this.xCenter, this.yCenter, this.minDimension / 2, 0, 2 * Math.PI, false);
      ctx.stroke();
    }

    if (tickOpts.display) {
      ctx.font = toFont(tickOpts.font).string;
      ctx.fillStyle = tickOpts.color;
      ctx.textBaseline = 'middle';

      this.rLabels.forEach((rLabel, index) => {
        const pt = this.rLabelPoints[index];

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(-0.5 * Math.PI);
        ctx.textAlign = 'center';
        ctx.fillText(rLabel, 0, 0);
        ctx.restore();
      });

      this.xLabels.forEach((xLabel, index) => {
        const pt = this.xLabelPoints[index];

        if (pt) {
          let align: CanvasTextAlign = 'left';
          let ang = Math.atan2(pt.y - this.yCenter, pt.x - this.xCenter);
          let textPadding = tickOpts.padding;

          if (pt.x < this.xCenter) {
            ang += Math.PI;
            align = 'right';
            textPadding *= -1;
          }

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(ang);
          ctx.textAlign = align;
          ctx.fillText(xLabel, textPadding, 0);
          ctx.restore();
        }
      });
    }

    ctx.restore();
  }

  /**
   * Pixel position of the complex value `real + imag * i`.
   */
  getPointPosition(real: number, imag: number): Point {
    // look for the intersection of the r circle and the x circle that is not the one along the right side of the canvas
    const realRadius = 1 / (1 + real) * (this.minDimension / 2); // scale for the minDimension size
    const realCenterX = this.xCenter + ((real / (1 + real)) * (this.minDimension / 2));
    const realCenterY = this.yCenter;

    const imagRadius = (1 / Math.abs(imag)) * (this.minDimension / 2);
    const imagCenterX = this.xCenter + (this.minDimension / 2); // far right side of the drawing area
    const imagCenterY = imag > 0 ? this.yCenter - imagRadius : this.yCenter + imagRadius;

    const r0 = Math.sqrt(Math.pow(imagCenterX - realCenterX, 2) + Math.pow(imagCenterY - realCenterY, 2));
    const angle = Math.atan2(realCenterY - imagCenterY, realCenterX - imagCenterX);
    const arccos = Math.acos((Math.pow(imagRadius, 2) - Math.pow(realRadius, 2)) / Math.pow(r0, 2));
    const phi = imag > 0 ? 0.5 * arccos + angle : -0.5 * arccos + angle;

    // We have an r and a phi from the point (imagCenterX, imagCenterY)
    // translate to an x and a y
    return {
      x: imag === 0 ? realCenterX - realRadius : (Math.cos(phi) * imagRadius) + imagCenterX,
      y: imag === 0 ? this.yCenter : (Math.sin(phi) * imagRadius) + imagCenterY
    };
  }
}
