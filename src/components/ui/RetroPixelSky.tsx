import { useEffect, useRef, type MutableRefObject } from 'react';
import suriyaSpriteUrl from '../../assets/suriya-runner.webp';
import { arcadeSfx } from '../../lib/arcadeAudio';

export interface ArcadeInputState {
  left: boolean;
  right: boolean;
  jump: boolean;
  manual: boolean;
}

interface RetroPixelSkyProps {
  inputRef?: MutableRefObject<ArcadeInputState>;
  onCoinCollect?: (totalCoins: number) => void;
  onModeChange?: (manual: boolean) => void;
}

interface Cloud {
  x: number;
  y: number;
  w: number;
  speed: number;
}

export function RetroPixelSky({
  inputRef,
  onCoinCollect,
  onModeChange,
}: RetroPixelSkyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spriteCanvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackInputRef = useRef<ArcadeInputState>({
    left: false,
    right: false,
    jump: false,
    manual: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const spriteCanvas = spriteCanvasRef.current;
    if (!canvas || !spriteCanvas) return;
    const ctx = canvas.getContext('2d');
    const sCtx = spriteCanvas.getContext('2d');
    if (!ctx || !sCtx) return;

    const controls = inputRef ?? fallbackInputRef;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const spriteImg = new Image();
    spriteImg.src = suriyaSpriteUrl;

    let W = 240;
    let H = 120;
    let cssW = 960;
    let cssH = 480;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        cssW = rect.width;
        cssH = rect.height;
        W = Math.max(120, Math.round(rect.width / 4));
        H = Math.max(80, Math.round(rect.height / 4));
        canvas.width = W;
        canvas.height = H;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        spriteCanvas.width = Math.round(cssW * dpr);
        spriteCanvas.height = Math.round(cssH * dpr);
        sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    const clouds: Cloud[] = [
      { x: 12, y: 12, w: 28, speed: 5.5 },
      { x: 105, y: 8, w: 34, speed: 4.0 },
      { x: 185, y: 16, w: 24, speed: 6.2 },
    ];

    const drawCloud = (cx: number, cy: number, cw: number) => {
      const x = Math.round(cx);
      const y = Math.round(cy);
      ctx.fillStyle = '#B8E0FF';
      ctx.fillRect(x + 1, y + 8, cw - 2, 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x, y + 3, cw, 5);
      ctx.fillRect(x + 3, y + 1, cw - 6, 3);
      ctx.fillRect(x + Math.floor(cw * 0.28), y - 1, Math.floor(cw * 0.42), 3);
    };

    const drawRoundedHill = (
      cx: number,
      groundY: number,
      halfW: number,
      height: number,
      fill: string,
      highlight: string,
      spot: string,
    ) => {
      for (let row = 0; row < height; row++) {
        const t = (row + 0.5) / height;
        const span = Math.max(2, Math.round(halfW * Math.pow(t, 0.62)));
        const y = groundY - height + row;
        const left = cx - span;
        const right = cx + span;

        ctx.fillStyle = '#1E2028';
        ctx.fillRect(left - 1, y, span * 2 + 2, 1);

        if (row > 0) {
          ctx.fillStyle = fill;
          ctx.fillRect(left, y, span * 2, 1);

          const hiW = Math.max(1, Math.floor(span * 0.35));
          ctx.fillStyle = highlight;
          ctx.fillRect(left, y, hiW, 1);
        } else {
          ctx.fillStyle = '#1E2028';
          ctx.fillRect(left, y, span * 2, 1);
        }

        if (row > 1 && span > 3) {
          ctx.fillStyle = spot;
          ctx.fillRect(right - 2, y, 2, 1);
        }
      }

      if (height >= 16) {
        ctx.fillStyle = spot;
        ctx.fillRect(cx - Math.floor(halfW * 0.32), groundY - Math.floor(height * 0.48), 3, 4);
        ctx.fillRect(cx + Math.floor(halfW * 0.18), groundY - Math.floor(height * 0.32), 2, 3);
      }
    };

    const drawQuestionBlock = (bx: number, by: number, bob: number) => {
      const y = Math.round(by + bob);
      ctx.fillStyle = '#1E2028';
      ctx.fillRect(bx, y, 12, 12);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(bx + 1, y + 1, 10, 10);
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(bx + 1, y + 1, 10, 1);
      ctx.fillRect(bx + 1, y + 1, 1, 10);
      ctx.fillStyle = '#78350F';
      ctx.fillRect(bx + 4, y + 3, 4, 1);
      ctx.fillRect(bx + 6, y + 4, 2, 2);
      ctx.fillRect(bx + 5, y + 6, 2, 1);
      ctx.fillRect(bx + 5, y + 8, 2, 2);
    };

    const drawCoin = (cx: number, cy: number) => {
      const x = Math.round(cx);
      const y = Math.round(cy);
      ctx.fillStyle = '#1E2028';
      ctx.fillRect(x, y, 5, 7);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(x + 1, y + 1, 3, 5);
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(x + 2, y + 2, 1, 3);
    };

    const drawPipe = (px: number, groundY: number, ph: number) => {
      const topY = groundY - ph;
      ctx.fillStyle = '#1E2028';
      ctx.fillRect(px - 1, topY, 16, 6);
      ctx.fillStyle = '#22C55E';
      ctx.fillRect(px, topY + 1, 14, 4);
      ctx.fillStyle = '#86EFAC';
      ctx.fillRect(px + 2, topY + 1, 2, 4);

      ctx.fillStyle = '#1E2028';
      ctx.fillRect(px + 1, topY + 6, 12, ph - 6);
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(px + 2, topY + 6, 10, ph - 6);
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(px + 3, topY + 6, 2, ph - 6);
    };

    const CELL = 96;
    const drawSuriyaSprite = (
      xNorm: number,
      feetYNorm: number,
      row: number,
      col: number,
      facingLeft: boolean,
    ) => {
      sCtx.clearRect(0, 0, cssW, cssH);
      if (!spriteImg.complete || spriteImg.naturalWidth === 0) return;
      sCtx.imageSmoothingEnabled = false;
      const drawSize = 68;
      const centerX = xNorm * cssW;
      const dy = feetYNorm * cssH - drawSize + 2;

      sCtx.save();
      if (facingLeft) {
        sCtx.translate(centerX, 0);
        sCtx.scale(-1, 1);
        sCtx.drawImage(
          spriteImg,
          col * CELL,
          row * CELL,
          CELL,
          CELL,
          -drawSize * 0.5,
          dy,
          drawSize,
          drawSize,
        );
      } else {
        sCtx.drawImage(
          spriteImg,
          col * CELL,
          row * CELL,
          CELL,
          CELL,
          centerX - drawSize * 0.5,
          dy,
          drawSize,
          drawSize,
        );
      }
      sCtx.restore();
    };

    // Player physics state (in low-res world coordinates: x in [0..W], y = feet height above ground)
    let playerX = 48;
    let playerHeight = 0; // height above groundY (0 = on ground)
    let vx = 0;
    let vy = 0;
    let facingLeft = false;
    let onGround = true;
    let jumpWasPressed = false;
    let coinTimer = 0;
    let coinCount = 0;
    let bumpedThisJump = false;
    let wasManual = false;
    let autoDemoBumped = false;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const key = e.key;
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        controls.current.left = true;
        controls.current.manual = true;
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        controls.current.right = true;
        controls.current.manual = true;
      } else if (key === 'ArrowUp' || key === 'w' || key === 'W' || key === ' ') {
        if (key === ' ') e.preventDefault();
        controls.current.jump = true;
        controls.current.manual = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key;
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        controls.current.left = false;
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        controls.current.right = false;
      } else if (key === 'ArrowUp' || key === 'w' || key === 'W' || key === ' ') {
        controls.current.jump = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let rafId = 0;
    let last = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      ctx.imageSmoothingEnabled = false;

      const groundY = H - 14;
      const band1 = Math.floor(H * 0.36);
      const band2 = Math.floor(H * 0.68);

      // 1. Stepped 16-bit Sky
      ctx.fillStyle = '#68B8FF';
      ctx.fillRect(0, 0, W, band1);
      ctx.fillStyle = '#89CEFF';
      ctx.fillRect(0, band1, W, band2 - band1);
      ctx.fillStyle = '#B3E2FF';
      ctx.fillRect(0, band2, W, groundY - band2);

      // 2. Pixel Sun
      const sunX = W - 24;
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(sunX, 10, 12, 12);
      ctx.fillStyle = '#FDE047';
      ctx.fillRect(sunX + 2, 12, 8, 8);

      // 3. Moving Pixel Clouds
      for (const c of clouds) {
        if (!prefersReducedMotion) {
          c.x += c.speed * dt;
          if (c.x > W + 10) c.x = -c.w - 10;
        }
        drawCloud(c.x, c.y, c.w);
      }

      // 4. Rounded-Dome 16-bit Hills
      drawRoundedHill(34, groundY, 24, 22, '#22C55E', '#4ADE80', '#15803D');
      drawRoundedHill(62, groundY, 15, 13, '#16A34A', '#4ADE80', '#14532D');
      drawRoundedHill(W - 44, groundY, 28, 25, '#22C55E', '#4ADE80', '#15803D');

      const qBlockX = 18;
      const pipeX = W - 26;
      const pipeH = 20;

      //Notify parent when entering manual P1 mode
      if (controls.current.manual && !wasManual) {
        wasManual = true;
        onModeChange?.(true);
      }

      if (coinTimer > 0) {
        coinTimer = Math.max(0, coinTimer - dt);
      }

      if (!prefersReducedMotion) {
        if (controls.current.manual) {
          // --- PLAYER 1 CONTROL MODE ---
          const moveSpeed = 52;
          if (controls.current.left && !controls.current.right) {
            vx = -moveSpeed;
            facingLeft = true;
          } else if (controls.current.right && !controls.current.left) {
            vx = moveSpeed;
            facingLeft = false;
          } else {
            vx = 0;
          }

          // Jump trigger (edge-triggered or holding on ground)
          if (controls.current.jump && onGround && !jumpWasPressed) {
            vy = 138;
            onGround = false;
            bumpedThisJump = false;
            arcadeSfx.playClick();
          }
          jumpWasPressed = controls.current.jump;

          // Horizontal move + pipe side collision
          const prevX = playerX;
          playerX += vx * dt;
          playerX = Math.max(8, Math.min(W - 8, playerX));

          // Pipe horizontal collision when below pipe top
          const pipeLeft = pipeX - 5;
          const pipeRight = pipeX + 18;
          if (playerHeight < pipeH - 2 && playerX > pipeLeft && playerX < pipeRight) {
            if (prevX <= pipeLeft) playerX = pipeLeft;
            else if (prevX >= pipeRight) playerX = pipeRight;
            else playerX = prevX;
          }

          // Vertical physics (gravity)
          vy -= 360 * dt;
          playerHeight += vy * dt;

          // Check landing on Pipe top
          const overPipe = playerX > pipeLeft + 1 && playerX < pipeRight - 1;
          const floorHeight = overPipe && playerHeight >= pipeH - 4 ? pipeH : 0;

          if (playerHeight <= floorHeight) {
            playerHeight = floorHeight;
            vy = 0;
            onGround = true;
            bumpedThisJump = false;
          } else {
            onGround = false;
          }

          // Check hitting '?' block from underneath (block at x: 18..30, height: 24..36 above ground)
          if (
            !bumpedThisJump &&
            vy > 0 &&
            playerX >= qBlockX - 2 &&
            playerX <= qBlockX + 14 &&
            playerHeight >= 14 &&
            playerHeight <= 28
          ) {
            bumpedThisJump = true;
            vy = -25;
            coinTimer = 0.65;
            coinCount += 1;
            arcadeSfx.playStart();
            onCoinCollect?.(coinCount);
          }
        } else {
          // --- AUTO DEMO MODE (before user takes control) ---
          vx = 32;
          facingLeft = false;
          playerX += vx * dt;
          if (playerX > W + 16) {
            playerX = -16;
            autoDemoBumped = false;
          }

          playerHeight = 0;
          onGround = true;
          if (playerX >= 8 && playerX <= 28) {
            const p = (playerX - 8) / 20;
            playerHeight = Math.sin(p * Math.PI) * 16;
            onGround = false;
            if (!autoDemoBumped && p >= 0.45) {
              autoDemoBumped = true;
              coinTimer = 0.65;
            }
          } else if (playerX >= pipeX - 18 && playerX <= pipeX + 18) {
            const p = (playerX - (pipeX - 18)) / 36;
            playerHeight = Math.sin(p * Math.PI) * 26;
            onGround = false;
          }
        }
      }

      // 5. Question Block + Coin pop + Pipe
      const idleBob = prefersReducedMotion ? 0 : Math.sin(now * 0.004) * 1.2;
      const hitBump = coinTimer > 0.45 ? -Math.sin(((coinTimer - 0.45) / 0.2) * Math.PI) * 4 : 0;
      drawQuestionBlock(qBlockX, groundY - 36, idleBob + hitBump);

      if (coinTimer > 0) {
        const coinProgress = 1 - coinTimer / 0.65;
        const coinY = groundY - 46 - Math.sin(coinProgress * Math.PI) * 14;
        drawCoin(qBlockX + 3, coinY);
      }

      drawPipe(pipeX, groundY, pipeH);

      // 6. Draw Suriya Sprite (Idle / Run / Jump)
      let spriteRow = 0;
      let spriteCol = 0;
      if (!prefersReducedMotion) {
        if (!onGround) {
          spriteRow = 2;
          spriteCol = vy > 40 ? 1 : vy > -20 ? 2 : 4;
        } else if (Math.abs(vx) > 1) {
          spriteRow = 1;
          spriteCol = Math.floor(now / 85) % 6;
        } else {
          spriteRow = 0;
          spriteCol = Math.floor(now / 180) % 6;
        }
      }
      drawSuriyaSprite(playerX / W, (groundY - playerHeight) / H, spriteRow, spriteCol, facingLeft);

      // 7. Grass Turf + Brick Ground
      ctx.fillStyle = '#1E2028';
      ctx.fillRect(0, groundY - 1, W, 1);
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(0, groundY, W, 4);
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(0, groundY, W, 2);

      ctx.fillStyle = '#B45309';
      ctx.fillRect(0, groundY + 4, W, H - (groundY + 4));
      ctx.fillStyle = '#78350F';
      ctx.fillRect(0, groundY + 9, W, 1);
      for (let bx = 0; bx < W; bx += 12) {
        ctx.fillRect(bx, groundY + 4, 1, 5);
        ctx.fillRect(bx + 6, groundY + 10, 1, 5);
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [inputRef, onCoinCollect, onModeChange]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full block"
        style={{ imageRendering: 'pixelated' }}
      />
      <canvas
        ref={spriteCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full block"
        style={{ imageRendering: 'pixelated' }}
      />
    </>
  );
}
