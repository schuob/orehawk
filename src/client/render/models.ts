import * as THREE from 'three';
import type { UnitType } from '../../sim/config';
import { type TeamMaterial, voxTeamMaterial } from './vox';
import { type CraftGeos, type VoxCraftModel, craftGeometries, voxCraftModel } from './vox-craft';
import { type HQModel as PolyHQ, type RigModel as PolyRig, hqModel as polyHQ, rigModel as polyRig } from './structures';
import { type VoxUnitGeos, voxUnitGeometries, voxUnitModel } from './vox-units';

/*
 * The game's models: voxel units and craft (vox-*.ts), drawn through the pixel
 * layer, and smooth full-res buildings (structures.ts). This file keeps the shapes game-view, title-view and icons use.
 */

export const TEAM = [0x3d8bff, 0xff3b30] as const;
export const TEAM_HI = [0x9cc7ff, 0xffa49c] as const;
export const ORE = 0xffcf5a;
/** World scale applied to unit models (model space voxel 0.065 -> 0.094 world). */
export const US = 1.45;

export interface UnitGeos extends VoxUnitGeos {
  craft: CraftGeos;
}

export function unitGeometries(): UnitGeos {
  return { ...voxUnitGeometries(), craft: craftGeometries() };
}

/** Instanced voxel material for unit meshes: side and damage flash come per instance. */
export function unitMaterial(): THREE.MeshToonMaterial {
  return voxTeamMaterial({ instanced: true }).material;
}

const sideMats: TeamMaterial[] = [];
function sideMaterial(side: 0 | 1): THREE.Material {
  sideMats[side] ??= voxTeamMaterial({ side });
  return sideMats[side].material;
}

/** A single unit at world scale (buy icons). */
export function unitModel(geos: UnitGeos, type: UnitType, side: 0 | 1): THREE.Group {
  const g = voxUnitModel(geos, type, sideMaterial(side));
  g.scale.setScalar(US);
  return g;
}

export type CraftModel = VoxCraftModel;

export function craftModel(side: 0 | 1, geos: UnitGeos): CraftModel {
  return voxCraftModel(side, geos.craft, (type, mat) => {
    const g = voxUnitModel(geos, type, mat);
    g.scale.setScalar(US * 0.9);
    return g;
  });
}

/** Buildings are smooth full-res models (structures.ts), not voxels. */
export type HQModel = PolyHQ;
export type RigModel = PolyRig;
export const hqModel = polyHQ;
export const rigModel = polyRig;

export function planetGeometry(): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.getAttribute('position');
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.04 * Math.sin(v.x * 7 + v.y * 3) + 0.03 * Math.cos(v.z * 9);
    p.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}
