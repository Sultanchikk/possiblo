# Build box.html = scene.html library + box.js, with a boxing-only renderFrame.
s = open('scene.html').read()
def r(a, b):
    global s
    assert a in s, a[:70]
    s = s.replace(a, b, 1)
r("    if (p.cool) { coolHands(ctx, fc, fu, o, p.cool); coolHands2(ctx, fc, fu, o, p.cool, t); }",
  "    if (p.cool) { coolHands(ctx, fc, fu, o, p.cool); coolHands2(ctx, fc, fu, o, p.cool, t); }\n    if (p.gloves) glove(ctx, fc, fu, o, back, p.gloves);")
r("  if (p.plaster) facePlaster(ctx, R, p.plaster, o);",
  "  if (p.plaster) facePlaster(ctx, R, p.plaster, o);\n  if (p.blindfold) blindfold(ctx, R, t, o);")
r("  out.armB = arm(shB, p.handB, true);", "  if (!p.armBOver) out.armB = arm(shB, p.handB, true);")
r("  out.armF = arm(shF, p.handF, false);", "  if (!p.armFOver) out.armF = arm(shF, p.handF, false);")
r("  out.head = P(X + hc.x * S, Y + hc.y * S);", "  if (p.armBOver) out.armB = arm(shB, p.handB, true);\n  if (p.armFOver) out.armF = arm(shF, p.handF, false);\n  out.head = P(X + hc.x * S, Y + hc.y * S);")
r("  const hc = P(n.x + 0.008 + (p.headDx ?? 0), n.y - R - 0.072 + (p.headDy ?? 0));",
  "  const hc0 = P(n.x + 0.008 + (p.headDx ?? 0), n.y - R - 0.072 + (p.headDy ?? 0)), _ta = p.headTilt ?? 0, _pv = P(n.x, n.y - 0.03);\n  const hc = P(_pv.x + (hc0.x - _pv.x) * Math.cos(_ta) - (hc0.y - _pv.y) * Math.sin(_ta), _pv.y + (hc0.x - _pv.x) * Math.sin(_ta) + (hc0.y - _pv.y) * Math.cos(_ta));")
i = s.index("window.renderFrame = function (t) {")
j = s.index("document.fonts.load")
s = s[:i] + open('box.js').read() + '\n' + open('light3d.js').read() + '\n' + open('arena2.js').read() + '\n' + open('../lib/retarget.js').read() + '\nwindow.MOCAP = ' + __import__('json').dumps({k: __import__('json').load(open(f'mocap/{k}.json')) for k in ['dex_jabs', 'kirito_guard']}) + ';\n' + open('mocap_drive.js').read() + "\nwindow.renderFrame = function (t) {\n  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.globalCompositeOperation = 'source-over';\n  boxFrame(t);\n};\n" + s[j:]
open('box.html', 'w').write(s)
