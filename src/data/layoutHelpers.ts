import type { QuadratNode } from '../types/hieroglyph';

export const g = (signId: string, scale?: 'sm' | 'md' | 'lg'): QuadratNode =>
  scale ? { type: 'glyph', signId, scale } : { type: 'glyph', signId };

export const h = (...children: QuadratNode[]): QuadratNode => ({
  type: 'h',
  children,
});

export const v = (...children: QuadratNode[]): QuadratNode => ({
  type: 'v',
  children,
});

export const cartouche = (
  nameType: 'prenomen' | 'nomen',
  ...children: QuadratNode[]
): QuadratNode => ({
  type: 'cartouche',
  nameType,
  children,
});

export function extractSignIds(node: QuadratNode): string[] {
  if (node.type === 'glyph') {
    return [node.signId];
  }
  return node.children.flatMap(extractSignIds);
}
