osc(10, 0.4, 8)
  .kaleid(24)
  .modulateRotate(osc(12, -0.1, 0).kaleid(12), 0.35)
  .pixelate(500, 500)
  .colorama(0.5)
  .out(o0);
