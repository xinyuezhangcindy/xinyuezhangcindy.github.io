"""
Cartographic Memory — Journey Board Illustration
FINAL PASS: Every pixel considered. Museum-quality craftsmanship.
"""

from PIL import Image, ImageDraw, ImageFont, ImageFilter
import random, math, os

FONT_DIR = "/Users/cindyzhang/Library/Application Support/Claude/local-agent-mode-sessions/skills-plugin/8034dfdc-e932-41a4-99fb-4dae5156fa90/24b43db6-4a77-4ca1-b9f4-cbb095cf9a26/skills/canvas-design/canvas-fonts"
OUT_PATH = "/Users/cindyzhang/Desktop/Career/AI /xinyuezhangcindy.github.io/public/board-illustration.png"

def F(name, size):
    try:
        return ImageFont.truetype(os.path.join(FONT_DIR, name), size)
    except:
        return ImageFont.load_default()

# ─── Palette ──────────────────────────────────────────────────────────────────
PARCHMENT  = (243, 235, 212)
BOARD_BG   = (247, 241, 226)
TERRA      = (196, 104,  72)
SLATE      = ( 85, 106, 130)
GOLD       = (192, 154,  82)
NAVY       = ( 64,  96, 136)
SAGE       = ( 78, 136,  97)
FOREST     = ( 36,  62,  12)
CHARCOAL   = ( 32,  30,  26)
MUTED      = (125, 115,  98)
ARROW_C    = (158, 144, 118)

def dk(c, a=40): return tuple(max(0,v-a) for v in c[:3])
def lt(c, a=40): return tuple(min(255,v+a) for v in c[:3])
def cl(v): return max(0,min(255,int(v)))

def cell_color(n):
    if  1<=n<= 8: return TERRA
    if  9<=n<=16: return SLATE
    if 17<=n<=24: return GOLD
    if 25<=n<=32: return NAVY
    return SAGE

# ─── Canvas ───────────────────────────────────────────────────────────────────
W, H     = 1000, 700
MARGIN   = 44
STRIP_W  = 24    # region label strip
TITLE_H  = 62
LEG_H    = 42

BX = MARGIN + STRIP_W   # board left edge
BY = MARGIN + TITLE_H
BW = W - BX - MARGIN
BH = H - BY - MARGIN - LEG_H

COLS, ROWS = 8, 5
CW = BW // COLS  # cell width  (~114px)
CH = BH // ROWS  # cell height (~107px)
GAP = 5          # spacing between cells

LABELS = {
    1:"START · Shenzhen", 2:"Roots",          3:"School Days",    4:"",
    5:"First Stage",      6:"Badminton",       7:"Boarding",       8:"Debates",
    9:"Beijing",          10:"Policy",         11:"Community",     12:"",
    13:"Late Nights",     14:"",               15:"College Apps",  16:"The Flight West",
    17:"Move to US",      18:"Claremont Y1",   19:"Economics",     20:"",
    21:"Sparkathon ⚡",   22:"Int'l Connect",  23:"Landesa",       24:"Brattle Group",
    25:"",                26:"New York",        27:"D.C.",          28:"Community Chest",
    29:"SF · Tilda",      30:"",               31:"Chicago",       32:"Cobalt Fashion",
    33:"30+ Countries",   34:"Backpacking",    35:"",              36:"The Writing",
    37:"Building",        38:"Community",      39:"Balance",       40:"NEXT ✦",
}

def cell_grid(n):
    """Return (col, data_row) where data_row 0 = bottom row (START)."""
    r = (n-1) // COLS
    p = (n-1) % COLS
    c = p if r%2==0 else COLS-1-p
    return c, r

def cell_px(col, drow):
    """Pixel bounding box. drow 0 = bottom = high y value."""
    display_row = ROWS - 1 - drow   # 0 = top in screen space
    x0 = BX + col*CW + GAP
    y0 = BY + display_row*CH + GAP
    x1 = BX + (col+1)*CW - GAP
    y1 = BY + (display_row+1)*CH - GAP
    return x0, y0, x1, y1

# ─── Text utils ───────────────────────────────────────────────────────────────

def tw(draw, t, f):
    bb = draw.textbbox((0,0), t, font=f); return bb[2]-bb[0]

def th(draw, t, f):
    bb = draw.textbbox((0,0), t, font=f); return bb[3]-bb[1]

def wrap_text(draw, text, fnt, max_w):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        t = (cur+" "+w).strip()
        if tw(draw,t,fnt)<=max_w or not cur: cur=t
        else: lines.append(cur); cur=w
    if cur: lines.append(cur)
    return lines

def draw_text_block(draw, lines, fnt, cx, cy, fill, lh):
    total = len(lines)*lh
    sy = cy - total//2
    for i, line in enumerate(lines):
        draw.text((cx, sy + i*lh + lh//2), line, font=fnt, fill=fill, anchor="mm")

# ─── Parchment texture ────────────────────────────────────────────────────────

def parchment_texture(img):
    rng = random.Random(17)
    px = img.load()
    for y in range(H):
        for x in range(W):
            r,g,b,a = px[x,y]
            if r > 165:
                n = rng.randint(-4,4)
                px[x,y] = (cl(r+n), cl(g+n), cl(b+int(n*0.45)), a)

# ─── Cell rendering ───────────────────────────────────────────────────────────

def render_cell(img, draw, n):
    col, drow = cell_grid(n)
    x0, y0, x1, y1 = cell_px(col, drow)
    cw, ch = x1-x0, y1-y0
    color  = cell_color(n)
    label  = LABELS.get(n, "")
    is_start = (n == 1)
    is_end   = (n == 40)
    empty    = (label == "")

    # ── Shadow ────────────────────────────────────────────────────────────────
    sh = Image.new("RGBA",(W,H),(0,0,0,0))
    sd = ImageDraw.Draw(sh)
    for off, alpha in [(4,20),(3,30),(2,22),(1,12)]:
        sd.rounded_rectangle([x0+off,y0+off,x1+off,y1+off],
                              radius=10, fill=(38,28,14,alpha))
    sh = sh.filter(ImageFilter.GaussianBlur(1.8))
    img.alpha_composite(sh)

    # ── Main fill ─────────────────────────────────────────────────────────────
    draw.rounded_rectangle([x0,y0,x1,y1], radius=10, fill=color)

    # ── Top highlight band ────────────────────────────────────────────────────
    # use a clipped layer approach
    hl_layer = Image.new("RGBA",(W,H),(0,0,0,0))
    hl_d = ImageDraw.Draw(hl_layer)
    hl_h = max(12, ch//4)
    hl_d.rounded_rectangle([x0,y0,x1,y1], radius=10, fill=(*lt(color,28),255))
    hl_d.rectangle([x0,y0+hl_h,x1,y1], fill=(0,0,0,0))
    # feather bottom of highlight
    for i in range(6):
        alpha = int(255*(1-i/6))
        hl_d.rectangle([x0,y0+hl_h-6+i,x1,y0+hl_h-5+i], fill=(*lt(color,28),alpha//4))
    img.alpha_composite(hl_layer)

    # Restore main color below highlight
    draw.rounded_rectangle([x0,y0+hl_h-2,x1,y1], radius=10, fill=color)

    # ── Borders ───────────────────────────────────────────────────────────────
    draw.rounded_rectangle([x0,y0,x1,y1], radius=10, outline=dk(color,50), width=1)
    draw.rounded_rectangle([x0+2,y0+2,x1-2,y1-2], radius=9,
                            outline=(*lt(color,32),90), width=1)

    # ── Cell number ───────────────────────────────────────────────────────────
    nf = F("InstrumentSans-Regular.ttf", 8)
    draw.text((x0+7, y0+6), str(n), font=nf, fill=(255,255,255,90))

    # ─────────────────────────────────────────────────────────────────────────
    # ── START ─────────────────────────────────────────────────────────────────
    if is_start:
        # Flag icon, centered at top of cell
        fcx = (x0+x1)//2
        fcy = y0 + 19
        draw.line([(fcx,fcy-2),(fcx,fcy+14)], fill=(255,255,255,210), width=2)
        draw.polygon([(fcx,fcy),(fcx+11,fcy+5),(fcx,fcy+10)], fill=(255,255,255,210))
        # Label
        lf = F("Lora-Bold.ttf", 10)
        lines = wrap_text(draw, label, lf, cw-18)
        draw_text_block(draw, lines, lf, (x0+x1)//2, (y0+y1)//2+9,
                        (255,255,255), lh=14)
        return

    # ── END ───────────────────────────────────────────────────────────────────
    if is_end:
        cx2, cy2 = (x0+x1)//2, y0+19
        # Layered glow
        glow = Image.new("RGBA",(W,H),(0,0,0,0))
        gd = ImageDraw.Draw(glow)
        for r2, a2 in [(16,18),(11,40),(7,72),(4,110),(2,150)]:
            gd.ellipse([cx2-r2,cy2-r2,cx2+r2,cy2+r2], fill=(255,252,185,a2))
        glow = glow.filter(ImageFilter.GaussianBlur(1.5))
        img.alpha_composite(glow)
        # Starburst
        for ang in range(0,360,45):
            r3 = math.radians(ang)
            draw.line([(cx2,cy2),
                       (cx2+int(math.cos(r3)*20),cy2+int(math.sin(r3)*20))],
                      fill=(255,245,150,65), width=1)
        lf = F("Lora-Bold.ttf", 12)
        draw.text(((x0+x1)//2,(y0+y1)//2+10), label, font=lf,
                  fill=(255,255,195), anchor="mm")
        return

    # ── EMPTY ─────────────────────────────────────────────────────────────────
    if empty:
        cx2, cy2 = (x0+x1)//2, (y0+y1)//2
        # Subtle diagonal dot grid
        dot_col = (255,255,255,28)
        spacing = 14
        for dy in range(-ch//2, ch//2, spacing):
            for dx in range(-cw//2, cw//2, spacing):
                px2, py2 = cx2+dx, cy2+dy
                if x0+6 <= px2 <= x1-6 and y0+6 <= py2 <= y1-6:
                    draw.ellipse([px2-1,py2-1,px2+1,py2+1], fill=dot_col)
        return

    # ── REGULAR LABEL ─────────────────────────────────────────────────────────
    max_w = cw - 18
    for sz in [11, 10, 9, 8]:
        lf = F("InstrumentSans-Bold.ttf", sz)
        lines = wrap_text(draw, label, lf, max_w)
        lh = sz + 4
        if len(lines)*lh <= ch - 28:
            break
    else:
        lf = F("InstrumentSans-Bold.ttf", 8)
        lines = wrap_text(draw, label, lf, max_w)
        lh = 11

    cell_cy = (y0+y1)//2 + 6
    draw_text_block(draw, lines, lf, (x0+x1)//2, cell_cy, (255,255,255), lh=lh)

# ─── Region strip ─────────────────────────────────────────────────────────────

def draw_region_strip(draw):
    regions = [
        (0, "CHINA",     TERRA),
        (1, "TRANSIT",   SLATE),
        (2, "CLAREMONT", GOLD),
        (3, "METRO",     NAVY),
        (4, "WORLD",     SAGE),
    ]
    sf = F("InstrumentSans-Regular.ttf", 7)
    bx = MARGIN + 3
    for drow, label, color in regions:
        dr = ROWS-1-drow
        ry0 = BY + dr*CH + 8
        ry1 = BY + (dr+1)*CH - 8
        # Color swatch bar
        draw.rounded_rectangle([bx, ry0, bx+5, ry1], radius=2, fill=color)
        draw.rounded_rectangle([bx, ry0, bx+5, ry1], radius=2,
                               outline=dk(color,32), width=1)
        # Vertical stacked letters
        mid_y = (ry0+ry1)//2
        n_chars = len(label)
        for i, c in enumerate(label):
            yy = mid_y - (n_chars*8)//2 + i*8 + 4
            draw.text((bx+12, yy), c, font=sf, fill=(102,88,70), anchor="mm")

# ─── Direction arrows ─────────────────────────────────────────────────────────

def draw_arrows(draw):
    af = F("InstrumentSans-Regular.ttf", 13)
    for drow in range(ROWS):
        dr = ROWS-1-drow
        mid_y = BY + dr*CH + CH//2
        if drow%2 == 0:   # L→R
            draw.text((BX+BW+7, mid_y), "→", font=af, fill=ARROW_C, anchor="lm")
        else:             # R→L
            draw.text((BX-7, mid_y), "←", font=af, fill=ARROW_C, anchor="rm")

# ─── Path layer ───────────────────────────────────────────────────────────────

def make_path_layer():
    layer = Image.new("RGBA",(W,H),(0,0,0,0))
    ld = ImageDraw.Draw(layer)
    pts = []
    for n in range(1,41):
        col,drow = cell_grid(n)
        x0,y0,x1,y1 = cell_px(col,drow)
        pts.append(((x0+x1)//2, (y0+y1)//2))
    for i in range(len(pts)-1):
        ax,ay = pts[i]; bx,by = pts[i+1]
        steps = 30
        for s in range(steps):
            t0,t1 = s/steps, (s+0.28)/steps
            ld.line([
                (int(ax+(bx-ax)*t0), int(ay+(by-ay)*t0)),
                (int(ax+(bx-ax)*t1), int(ay+(by-ay)*t1)),
            ], fill=(144,130,104,40), width=1)
    return layer

# ─── Grid guides ──────────────────────────────────────────────────────────────

def draw_grid(draw):
    c = (175,162,135,15)
    step = 40
    for x in range(BX, BX+BW, step):
        draw.line([(x,BY),(x,BY+BH)], fill=c, width=1)
    for y in range(BY, BY+BH, step):
        draw.line([(BX,y),(BX+BW,y)], fill=c, width=1)

# ─── Frame ────────────────────────────────────────────────────────────────────

def draw_frame(draw):
    G = 14
    x0, y0 = BX-5, BY
    x1, y1 = W-MARGIN, H-MARGIN-LEG_H
    draw.rectangle([x0,y0,x1,y1], outline=FOREST, width=4)
    draw.rectangle([x0+G,y0+G,x1-G,y1-G], outline=FOREST, width=2)
    for cx2, cy2 in [(x0+G,y0+G),(x1-G,y0+G),(x0+G,y1-G),(x1-G,y1-G)]:
        s = 5
        draw.polygon([(cx2,cy2-s),(cx2+s,cy2),(cx2,cy2+s),(cx2-s,cy2)], fill=FOREST)
    draw_compass(draw, x1-30, y1-30, 17)

def draw_compass(draw, cx, cy, sz):
    fc = (*FOREST, 185)
    fl = (*FOREST, 95)
    for ang, shade in [(0,fc),(90,fl),(180,fc),(270,fl)]:
        r = math.radians(ang)
        tx,ty = cx+math.sin(r)*sz, cy-math.cos(r)*sz
        p = math.radians(ang+90)
        b1x,b1y = cx+math.sin(p)*2.5, cy-math.cos(p)*2.5
        b2x,b2y = cx-math.sin(p)*2.5, cy+math.cos(p)*2.5
        draw.polygon([(tx,ty),(b1x,b1y),(b2x,b2y)], fill=shade)
    draw.ellipse([cx-2.5,cy-2.5,cx+2.5,cy+2.5], fill=fc)
    nf = F("InstrumentSans-Regular.ttf", 7)
    draw.text((cx, cy-sz-5), "N", font=nf, fill=fc, anchor="mm")

# ─── Title ────────────────────────────────────────────────────────────────────

def draw_title(draw):
    ty = MARGIN + TITLE_H//2

    # Main title
    tf = F("Lora-Bold.ttf", 34)
    draw.text((W//2, ty-4), "The Journey", font=tf, fill=CHARCOAL, anchor="mm")
    title_w = tw(draw, "The Journey", tf)

    # Flanking rules + diamonds
    gap_t = 18
    dash_w = 60
    lx0 = W//2 - title_w//2 - gap_t - dash_w
    lx1 = W//2 - title_w//2 - gap_t
    rx0 = W//2 + title_w//2 + gap_t
    rx1 = W//2 + title_w//2 + gap_t + dash_w
    ry  = ty - 4
    lc  = (*FOREST, 105)
    draw.line([(lx0,ry),(lx1,ry)], fill=lc, width=1)
    draw.line([(rx0,ry),(rx1,ry)], fill=lc, width=1)
    for dx in [lx0, rx1]:
        draw.polygon([(dx,ry-3),(dx+3,ry),(dx,ry+3),(dx-3,ry)], fill=(*FOREST,130))

    # Subtitle
    sf = F("InstrumentSans-Regular.ttf", 11)
    draw.text((W//2, ty+17), "Hover to explore each stop",
              font=sf, fill=(*MUTED[:3],190), anchor="mm")

    # Left: italic date
    itf = F("Lora-Italic.ttf", 12)
    draw.text((BX, ty-2), "1998 → present",
              font=itf, fill=(174,156,118), anchor="lm")

# ─── Legend ───────────────────────────────────────────────────────────────────

def draw_legend(draw):
    items = [
        (TERRA,"China"),(SLATE,"Transition"),(GOLD,"Claremont"),
        (NAVY,"New York · DC"),(SAGE,"SF · Chicago · World"),
    ]
    lf  = F("InstrumentSans-Regular.ttf", 9)
    ltf = F("InstrumentSans-Regular.ttf", 8)
    sw  = 11; gap = 16
    leg_y = H - MARGIN - LEG_H + 15

    total = sum(sw+5+tw(draw,label,lf)+gap for _,label in items) - gap
    x = W - MARGIN - total

    draw.text((x-42, leg_y+1), "LEGEND", font=ltf, fill=(132,118,96), anchor="lm")
    draw.line([(x-42,leg_y+13),(x-8,leg_y+13)], fill=(160,146,118,130), width=1)

    for color, label in items:
        draw.rounded_rectangle([x,leg_y-1,x+sw,leg_y+sw], radius=2, fill=color)
        draw.rounded_rectangle([x,leg_y-1,x+sw,leg_y+sw], radius=2,
                               outline=dk(color,40), width=1)
        draw.text((x+sw+5, leg_y+sw//2), label, font=lf, fill=(88,75,56), anchor="lm")
        x += sw+5+tw(draw,label,lf)+gap

# ─── Main ─────────────────────────────────────────────────────────────────────

def add_vignette(img):
    """Warm dark vignette around the canvas edges for depth."""
    vig = Image.new("RGBA",(W,H),(0,0,0,0))
    vd  = ImageDraw.Draw(vig)
    # Draw several concentric dark-edged rectangles with decreasing opacity
    steps = 28
    for i in range(steps):
        t = i / steps
        pad = int(t * min(W,H) * 0.45)
        alpha = int((1-t)**2.2 * 52)
        vd.rectangle([pad,pad,W-pad,H-pad], outline=(30,20,8,alpha), width=2)
    vig = vig.filter(ImageFilter.GaussianBlur(20))
    img.alpha_composite(vig)

def add_border_ornaments(draw):
    """Decorative tick marks along the outer frame edges (cartographic scale marks)."""
    x0, y0 = BX-5, BY
    x1, y1 = W-MARGIN, H-MARGIN-LEG_H
    tick_col = (*FOREST, 60)
    tick_len = 4
    # Top and bottom edges
    for x in range(x0+30, x1-20, 30):
        draw.line([(x,y0+4),(x,y0+4+tick_len)], fill=tick_col, width=1)
        draw.line([(x,y1-4-tick_len),(x,y1-4)], fill=tick_col, width=1)
    # Left and right edges
    for y in range(y0+30, y1-20, 28):
        draw.line([(x0+4,y),(x0+4+tick_len,y)], fill=tick_col, width=1)
        draw.line([(x1-4-tick_len,y),(x1-4,y)], fill=tick_col, width=1)

def render():
    # Base image
    img = Image.new("RGBA",(W,H),(*PARCHMENT,255))
    parchment_texture(img)
    draw = ImageDraw.Draw(img,"RGBA")

    # Board panel fill
    draw.rectangle([BX-5, BY, W-MARGIN, H-MARGIN-LEG_H], fill=(*BOARD_BG,255))

    # Subtle cartographic grid
    draw_grid(draw)

    # Path connects (drawn beneath cells)
    img.alpha_composite(make_path_layer())

    # All 40 cells
    for n in range(1,41):
        render_cell(img, draw, n)

    # UI elements over cells
    draw_arrows(draw)
    draw_region_strip(draw)
    draw_frame(draw)
    add_border_ornaments(draw)
    draw_title(draw)
    draw_legend(draw)

    # Warm vignette — subtle depth
    add_vignette(img)

    # Save
    img.convert("RGB").save(OUT_PATH, "PNG", dpi=(144,144), optimize=True)
    print(f"Saved → {OUT_PATH}  [{W}×{H}]")
    from PIL import Image as _I
    v = _I.open(OUT_PATH)
    print(f"Verified: {v.size}, mode={v.mode}")

if __name__ == "__main__":
    render()
