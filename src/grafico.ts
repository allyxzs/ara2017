import { demo } from "./core.ts";
export function grafico(): string {
  let out = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">';
  out += '<rect width="640" height="360" fill="#0a1424"/><text x="30" y="40" fill="#ffffff" font-size="22" font-family="sans-serif">ARA 2017 · Hospital Logistics Robot Board</text>';
  demo().items.forEach((r: any, i: number) => {
    const y = 70 + i * 52;
    out += '<text x="30" y="' + (y+18) + '" fill="#dbe7f5" font-size="15" font-family="sans-serif">' + r.name.slice(0,38) + '</text>'
      + '<rect x="30" y="' + (y+24) + '" width="520" height="14" rx="7" fill="#16263f"/>'
      + '<rect x="30" y="' + (y+24) + '" width="' + Math.trunc(r.score*5.2) + '" height="14" rx="7" fill="#fbbf24"/>'
      + '<text x="560" y="' + (y+37) + '" fill="#22d3ee" font-size="16" font-family="sans-serif">' + r.score.toFixed(1) + '</text>';
  });
  return out + "</svg>\n";
}
