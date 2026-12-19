"""Tegner app-ikonet (mopedbil på korall bakgrunn) i de størrelsene iPhone og manifestet trenger."""
from PIL import Image, ImageDraw
S = 1024
def icon():
    im = Image.new('RGB', (S, S), '#FF5A6E'); d = ImageDraw.Draw(im)
    d.ellipse((-200, 560, 1224, 1500), fill='#FF7385')
    k = S / 300; ox, oy = 0, 180
    P = lambda pts: [(ox + x * k, oy + y * k) for x, y in pts]
    d.polygon(P([(38,128),(38,92),(44,76),(56,72),(84,40),(92,33),(102,32),(190,32),(204,34),(212,44),(232,76),(252,82),(262,90),(264,100),(264,128)]), fill='#FFFFFF')
    d.polygon(P([(96,44),(144,44),(144,76),(68,76)]), fill='#1F2340')
    d.polygon(P([(154,44),(190,44),(200,50),(216,76),(154,76)]), fill='#1F2340')
    d.rounded_rectangle(P([(30,122),(270,132)]), radius=5*k, fill='#1F2340')
    for cx in (88, 218):
        d.ellipse(P([(cx-22,110),(cx+22,154)]), fill='#1F2340'); d.ellipse(P([(cx-10,122),(cx+10,142)]), fill='#FFE08A')
    d.rounded_rectangle(P([(252,96),(266,106)]), radius=4*k, fill='#FFE08A')
    return im
im = icon()
for name, size in (('icon-512.png', 512), ('icon-192.png', 192), ('apple-touch-icon.png', 180)):
    im.resize((size, size), Image.LANCZOS).save('icons/' + name)
