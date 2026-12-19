"""Tegner app-ikonet (mintgrønn mopedbil med svart tak) i størrelsene iPhone og manifestet trenger."""
from PIL import Image, ImageDraw
S = 1024; k = S / 300 * 1.3; ox, oy = S / 2 - 150 * k, 512 - 86 * k + 10
Q = lambda pts: [(ox + x * k, oy + y * k) for x, y in pts]
P = lambda pts: Q([(.8 * x + 30, 1.1 * y - 13) for x, y in pts])  # kort og høy, som forsidebilen
MINT, SHADE, BLK = '#BFE5C3', '#A9D7B0', '#15171C'
im = Image.new('RGB', (S, S), '#FFF1E6'); d = ImageDraw.Draw(im)
d.ellipse((-250, 640, 1274, 1500), fill='#FFD9CF')
d.polygon(P([(40,130),(40,92),(43,84),(50,80),(80,76),(118,34),(124,29),(132,28),(236,28),(247,31),(254,42),(262,84),(262,130)]), fill=MINT)
d.polygon(P([(40,112),(262,112),(262,130),(40,130)]), fill=SHADE)
d.polygon(P([(52,80),(80,76),(118,34),(124,29),(132,28),(236,28),(246,30),(251,35),(196,35),(196,82),(98,82),(60,85)]), fill=BLK)
d.polygon(P([(133,40),(188,40),(188,77),(105,77)]), fill='#2E3947')
d.polygon(P([(236,35),(251,35),(258,78),(236,78)]), fill=BLK)
d.polygon(P([(105,86),(112,86),(135,126),(127,126)]), fill=BLK)
d.polygon(P([(121,98),(206,98),(202,106),(126,106)]), fill=BLK)
d.rounded_rectangle(P([(40,88),(82,92)]), radius=2*k, fill=BLK); d.rounded_rectangle(P([(74,88),(82,92)]), radius=2*k, fill='#FF9F43')
d.rounded_rectangle(P([(88,70),(112,79)]), radius=4*k, fill=MINT, outline='#8FC09A', width=4)
for cx in (104, 203):
    c = lambda r: Q([(cx-r,128-r),(cx+r,128+r)])
    d.ellipse(c(24), fill=BLK); d.ellipse(c(15.5), fill='#F2F4F5')
    d.polygon(Q([(cx-12,125),(cx-3,116),(cx+12,131),(cx+3,140)]), fill=BLK); d.polygon(Q([(cx+12,125),(cx+3,116),(cx-12,131),(cx-3,140)]), fill=BLK)
    d.ellipse(c(5.5), fill='#F2F4F5'); d.ellipse(c(2.5), fill=BLK)
for name, size in (('icon-512.png', 512), ('icon-192.png', 192), ('apple-touch-icon.png', 180)):
    im.resize((size, size), Image.LANCZOS).save('icons/' + name)
