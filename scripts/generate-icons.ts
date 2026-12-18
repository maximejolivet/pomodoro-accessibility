/**
 * Icônes et écrans de lancement, pour Android et pour le web, depuis les deux SVG de
 * `resources/`. Le rendu passe par Chromium (déjà installé pour les tests) : c'est le même
 * moteur que celui qui affiche l'app, donc les dégradés et le `mix-blend-mode` du cadran
 * sortent identiques à ce qu'on voit à l'écran.
 *
 *   node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/generate-icons.ts
 */
import { chromium, type Browser } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const ICON = readFileSync(join(ROOT, 'resources/app-icon.svg'), 'utf8');
const FOREGROUND = readFileSync(
  join(ROOT, 'resources/app-icon-foreground.svg'),
  'utf8',
);
const FAVICON = readFileSync(join(ROOT, 'public/favicon.svg'), 'utf8');

/**
 * Fond de l'écran de lancement : noir. Il vaut pour les deux thèmes, il ne fait aucun éclair
 * blanc au réveil dans le noir, et c'est sur lui que le voile d'amorçage de l'app enchaîne
 * sans une couture - `index.html` ouvre sur le même noir.
 */
const SPLASH_BG = '#000000';

/** Densités Android, et le facteur qui les sépare de mdpi. */
const DENSITIES = [
  { dir: 'mdpi', scale: 1 },
  { dir: 'hdpi', scale: 1.5 },
  { dir: 'xhdpi', scale: 2 },
  { dir: 'xxhdpi', scale: 3 },
  { dir: 'xxxhdpi', scale: 4 },
] as const;

/** Tailles des icônes du manifeste PWA (`public/manifest.webmanifest`). */
const PWA_ICON_SIZES = [72, 96, 128, 144, 152, 192, 384, 512] as const;

/** Écrans de lancement Android : les tailles posées par Capacitor, reprises telles quelles. */
const SPLASHES = [
  { dir: 'port-mdpi', w: 320, h: 480 },
  { dir: 'port-hdpi', w: 480, h: 800 },
  { dir: 'port-xhdpi', w: 720, h: 1280 },
  { dir: 'port-xxhdpi', w: 960, h: 1600 },
  { dir: 'port-xxxhdpi', w: 1280, h: 1920 },
  { dir: 'land-mdpi', w: 480, h: 320 },
  { dir: 'land-hdpi', w: 800, h: 480 },
  { dir: 'land-xhdpi', w: 1280, h: 720 },
  { dir: 'land-xxhdpi', w: 1600, h: 960 },
  { dir: 'land-xxxhdpi', w: 1920, h: 1280 },
] as const;

function write(path: string, data: Buffer): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
  console.log(
    `✓ ${path.replace(ROOT + '/', '')} (${data.length >= 1024 ? Math.round(data.length / 1024) + ' Ko' : data.length + ' o'})`,
  );
}

/**
 * Un .ico : un en-tête, puis un PNG par taille (Windows et les navigateurs acceptent les PNG bruts).
 */
function ico(images: { size: number; png: Buffer }[]): Buffer {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, png }, i) => {
    const o = 6 + i * 16;
    head.writeUInt8(size === 256 ? 0 : size, o);
    head.writeUInt8(size === 256 ? 0 : size, o + 1);
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(png.length, o + 8);
    head.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  return Buffer.concat([head, ...images.map((i) => i.png)]);
}

/** Une page qui ne montre que ce qu'on lui donne : ni marge, ni fond, ni barre de défilement. */
async function shoot(
  browser: Browser,
  html: string,
  width: number,
  height: number,
  transparent: boolean,
): Promise<Buffer> {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  await page.setContent(
    `<!doctype html><html><head><meta charset="utf-8"><style>
       html,body{margin:0;padding:0;width:${width}px;height:${height}px;overflow:hidden}
       svg{display:block}
     </style></head><body>${html}</body></html>`,
  );
  const shot = await page.screenshot({ omitBackground: transparent });
  await page.close();
  return shot;
}

/** Le SVG à une taille donnée : la balise porte ses dimensions, la page fait le reste. */
function sized(svg: string, size: number): string {
  return svg.replace(
    /width="\d+" height="\d+"/,
    `width="${size}" height="${size}"`,
  );
}

async function main(): Promise<void> {
  const browser = await chromium.launch();

  // --- Android : icône pleine, icône ronde, et l'avant-plan de l'icône adaptative.
  for (const { dir, scale } of DENSITIES) {
    const base = join(ROOT, 'android/app/src/main/res/mipmap-' + dir);
    const px = Math.round(48 * scale);
    write(
      join(base, 'ic_launcher.png'),
      await shoot(browser, sized(ICON, px), px, px, true),
    );
    write(
      join(base, 'ic_launcher_round.png'),
      await shoot(
        browser,
        `<div style="width:${px}px;height:${px}px;border-radius:50%;overflow:hidden">${sized(ICON, px)}</div>`,
        px,
        px,
        true,
      ),
    );
    const fg = Math.round(108 * scale);
    write(
      join(base, 'ic_launcher_foreground.png'),
      await shoot(browser, sized(FOREGROUND, fg), fg, fg, true),
    );
  }

  /**
   * Écrans de lancement : fond noir plein, sans logo. Le logo n'apparaît pas avant l'ouverture
   * de l'app ; il reste dans l'icône et dans l'écran d'amorçage du web.
   */
  const centered = (w: number, h: number) =>
    `<div style="width:${w}px;height:${h}px;background:${SPLASH_BG}"></div>`;

  for (const { dir, w, h } of SPLASHES) {
    write(
      join(ROOT, `android/app/src/main/res/drawable-${dir}/splash.png`),
      await shoot(browser, centered(w, h), w, h, false),
    );
  }

  // Le repli sans qualificatif : Android s'en sert quand aucune densité ne correspond.
  write(
    join(ROOT, 'android/app/src/main/res/drawable/splash.png'),
    await shoot(browser, centered(720, 1280), 720, 1280, false),
  );

  // --- Web : favicon.ico (16, 32, 48 px) depuis le favicon SVG, le même dessin que l'onglet.
  const favicons: { size: number; png: Buffer }[] = [];
  for (const size of [16, 32, 48]) {
    favicons.push({
      size,
      png: await shoot(browser, FAVICON, size, size, true),
    });
  }
  write(join(ROOT, 'public/favicon.ico'), ico(favicons));

  // --- Web : l'icône de l'écran d'accueil, quand le site est ajouté depuis Safari.
  write(
    join(ROOT, 'public/apple-touch-icon.png'),
    await shoot(browser, sized(ICON, 180), 180, 180, false),
  );

  // --- Web : les icônes du manifeste (PWA), opaques de bord à bord comme l'icône Android.
  for (const size of PWA_ICON_SIZES) {
    write(
      join(ROOT, `public/icons/icon-${size}x${size}.png`),
      await shoot(browser, sized(ICON, size), size, size, false),
    );
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
