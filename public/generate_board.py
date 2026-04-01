"""
Journey Board Illustration Generator — 3x4 vibrant snake-path grid
Run: python3 generate_board.py
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, math

W, H = 1400, 1040
img = Image.new("RGB", (W, H), "#FFFFFF")
draw = ImageDraw.Draw(img)

# ── Fonts ─────────────────────────────────────────────────────────────────────
def load_font(size, bold=False):
    candidates = [
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/Arial.ttf",
        "/Library/Fonts/Arial Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default(size=size)

f_title    = load_font(68, bold=True)
f_sub      = load_font(22)
f_label    = load_font(28, bold=True)
f_num      = load_font(18)
f_legend   = load_font(19)

# ── Colors ────────────────────────────────────────────────────────────────────
GROUPS = {
    "start":  ("#F59E0B", "#FCD34D"),
    "china":  ("#E05D44", "#F28B74"),
    "us":     ("#7C3AED", "#A78BFA"),
    "cities": ("#2563EB", "#60A5FA"),
    "world":  ("#059669", "#34D399"),
    "end":    ("#EC4899", "#8B5CF6"),
}

# ── Cell data ─────────────────────────────────────────────────────────────────
CELLS = [
    (1,  "START",         "china"),
    (2,  "Shenzhen",      "china"),
    (3,  "Beijing",       "china"),
    (4,  "Leaving Home",  "us"),
    (5,  "Claremont",     "us"),
    (6,  "Sparkathon",    "us"),
    (7,  "New York",      "cities"),
    (8,  "San Francisco", "cities"),
    (9,  "Chicago",       "cities"),
    (10, "30+ Countries", "world"),
    (11, "The Writing",   "world"),
    (12, "NEXT",          "end"),
]

EMOJIS = {1:"🚀",2:"🏙",3:"🏯",4:"✈",5:"🌅",6:"⚡",7:"🗽",8:"🌁",9:"💨",10:"🎒",11:"✍",12:"✨"}

# ── Board geometry ────────────────────────────────────────────────────────────
COLS, ROWS = 4, 3
CW, CH = 270, 236
GAP = 22
PAD = 44

board_w = COLS * CW + (COLS - 1) * GAP
board_h = ROWS * CH + (ROWS - 1) * GAP
bx = (W - board_w) // 2
by = 148

def cell_pos(pos):
    """Return (col_idx, row_idx) display coordinates."""
    if pos <= 4:   return pos - 1,      2   # bottom, L→R
    elif pos <= 8: return 3 - (pos - 5), 1  # middle, R→L
    else:          return pos - 9,       0  # top, L→R

def cell_xy(col, row):
    return bx + col * (CW + GAP), by + row * (CH + GAP)

# ── Drawing helpers ───────────────────────────────────────────────────────────
def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def draw_vgradient_rect(x, y, w, h, r, c1_hex, c2_hex):
    """Vertical gradient rounded rectangle."""
    c1, c2 = hex_to_rgb(c1_hex), hex_to_rgb(c2_hex)
    grad = Image.new("RGB", (w, h))
    gd = ImageDraw.Draw(grad)
    for dy in range(h):
        t = dy / max(h - 1, 1)
        col = tuple(int(c1[i] + t * (c2[i] - c1[i])) for i in range(3))
        gd.line([(0, dy), (w, dy)], fill=col)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([(0, 0), (w-1, h-1)], radius=r, fill=255)
    img.paste(grad, (x, y), mask)

def draw_card_shadow(x, y, w, h, r=24):
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle(
        [(x + 6, y + 8), (x + w + 6, y + h + 8)], radius=r, fill=(0, 0, 0, 40))
    img.paste(sh.filter(ImageFilter.GaussianBlur(12)), (0, 0), sh.split()[3])

def centered(draw_, cx, cy, text, font, fill, max_w=None):
    if max_w:
        words = text.split()
        lines, cur = [], []
        for word in words:
            trial = " ".join(cur + [word])
            bb = font.getbbox(trial)
            if bb[2] - bb[0] > max_w and cur:
                lines.append(" ".join(cur)); cur = [word]
            else:
                cur.append(word)
        if cur: lines.append(" ".join(cur))
        lh = font.getbbox("A")[3] - font.getbbox("A")[1] + 4
        start_y = cy - (len(lines) * lh) // 2
        for i, line in enumerate(lines):
            bb = font.getbbox(line)
            tw = bb[2] - bb[0]
            draw_.text((cx - tw // 2, start_y + i * lh), line, font=font, fill=fill)
        return
    bb = font.getbbox(text)
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    draw_.text((cx - tw // 2, cy - th // 2), text, font=font, fill=fill)

# ── Background dot grid ───────────────────────────────────────────────────────
for gx in range(0, W, 36):
    for gy in range(0, H, 36):
        draw.ellipse([(gx-1, gy-1), (gx+1, gy+1)], fill="#EAECF0")

# ── Board backing card ────────────────────────────────────────────────────────
card_x, card_y = bx - PAD, by - PAD
card_w, card_h = board_w + PAD * 2, board_h + PAD * 2
bg_sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(bg_sh).rounded_rectangle(
    [(card_x + 12, card_y + 14), (card_x + card_w + 12, card_y + card_h + 14)],
    radius=36, fill=(0, 0, 0, 25))
img.paste(bg_sh.filter(ImageFilter.GaussianBlur(18)), (0, 0), bg_sh.split()[3])
draw.rounded_rectangle([(card_x, card_y), (card_x + card_w, card_y + card_h)],
                        radius=36, fill="#F8FAFE", outline="#E5E7EB", width=1)

# ── Title ─────────────────────────────────────────────────────────────────────
centered(draw, W // 2, 56, "The Journey", f_title, "#111827")
centered(draw, W // 2, 114, "tap a stop to explore", f_sub, "#9CA3AF")

# ── Connector arrows ──────────────────────────────────────────────────────────
def arrow_up(x, y1, y2, color="#CBD5E1"):
    draw.line([(x, y1), (x, y2)], fill=color, width=3)
    draw.polygon([(x, y2), (x - 8, y2 + 14), (x + 8, y2 + 14)], fill=color)

# Right edge: row1 → row2
ax_r = bx + board_w + 18
ay_r_start = by + 2 * (CH + GAP)           # top of bottom row
ay_r_end   = by + 1 * (CH + GAP) + CH      # bottom of middle row
arrow_up(ax_r, ay_r_end, ay_r_start)

# Left edge: row2 → row3
ax_l = bx - 18
ay_l_start = by + 1 * (CH + GAP)           # top of middle row
ay_l_end   = by + 0 * (CH + GAP) + CH      # bottom of top row
arrow_up(ax_l, ay_l_end, ay_l_start)

# ── Cells ─────────────────────────────────────────────────────────────────────
for (pos, label, group) in CELLS:
    col, row = cell_pos(pos)
    x, y = cell_xy(col, row)
    c1, c2 = GROUPS[group]
    r = 22

    draw_card_shadow(x, y, CW, CH, r=r)
    draw_vgradient_rect(x, y, CW, CH, r, c1, c2)

    # Sheen stripe at top
    sheen = Image.new("RGBA", (CW, 8), (255, 255, 255, 55))
    img.paste(sheen, (x, y))

    # Cell number
    draw.text((x + 13, y + 11), str(pos), font=f_num, fill=(255, 255, 255, 150))

    # Emoji (text fallback — emoji may not render on all systems)
    emoji_text = EMOJIS.get(pos, "")
    try:
        centered(draw, x + CW // 2, y + CH // 2 - 36, emoji_text, f_label, "white")
    except Exception:
        pass

    # Label
    centered(draw, x + CW // 2, y + CH // 2 + 28, label, f_label, "white", max_w=CW - 28)

    # START / END badge
    if pos == 1:
        bw2, bh2 = 58, 22
        bx2, by2 = x + CW - bw2 - 10, y + 10
        draw.rounded_rectangle([(bx2, by2), (bx2+bw2, by2+bh2)], radius=6,
                                fill=(255, 255, 255, 110))
        bb = f_num.getbbox("START")
        draw.text((bx2 + (bw2-(bb[2]-bb[0]))//2, by2+3), "START", font=f_num, fill="#92400E")
    if pos == 12:
        bw2, bh2 = 40, 22
        bx2, by2 = x + CW - bw2 - 10, y + 10
        draw.rounded_rectangle([(bx2, by2), (bx2+bw2, by2+bh2)], radius=6,
                                fill=(255, 255, 255, 90))
        bb = f_num.getbbox("END")
        draw.text((bx2 + (bw2-(bb[2]-bb[0]))//2, by2+3), "END", font=f_num, fill="#4C1D95")

# ── Legend ────────────────────────────────────────────────────────────────────
legend = [("China", GROUPS["china"][0]), ("US", GROUPS["us"][0]),
          ("Cities", GROUPS["cities"][0]), ("World", GROUPS["world"][0])]
lx = (W - 460) // 2
ly = card_y + card_h + 30
for lbl, col in legend:
    draw.rounded_rectangle([(lx, ly+1), (lx+18, ly+19)], radius=4, fill=col)
    draw.text((lx + 24, ly), lbl, font=f_legend, fill="#6B7280")
    bb = f_legend.getbbox(lbl)
    lx += 24 + (bb[2]-bb[0]) + 28

# ── Save ──────────────────────────────────────────────────────────────────────
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "board-illustration.png")
img.save(out, "PNG", dpi=(144, 144))
print(f"✓ Saved {W}×{H}px → {out}")
