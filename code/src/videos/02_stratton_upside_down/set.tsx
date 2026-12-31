// 02_stratton_upside_down set: bedroom, study, laboratory environments
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '02_stratton_upside_down/voice.wav',
  bed: null,
};

export const useSetData = () => useMats();

const BED = () => {
  const group = new THREE.Group();
  const frameGeo = new THREE.BoxGeometry(2, 0.15, 1.8);
  const frameMat = new THREE.MeshStandardMaterial({color: '#3a2a1a', roughness: 0.8, metalness: 0.1});
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.position.set(0, 0.075, 0);
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  const mattressGeo = new THREE.BoxGeometry(1.9, 0.25, 1.7);
  const mattressMat = new THREE.MeshStandardMaterial({color: '#f4ead6', roughness: 0.9, metalness: 0});
  const mattress = new THREE.Mesh(mattressGeo, mattressMat);
  mattress.position.set(0, 0.275, 0);
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  group.add(mattress);

  const pillowGeo = new THREE.BoxGeometry(0.6, 0.12, 0.4);
  const pillowMat = new THREE.MeshStandardMaterial({color: '#fdf9f6', roughness: 0.9, metalness: 0});
  const pillow = new THREE.Mesh(pillowGeo, pillowMat);
  pillow.position.set(0, 0.45, 0.65);
  pillow.castShadow = true;
  group.add(pillow);

  return group;
};

const SIDE_TABLE = () => {
  const group = new THREE.Group();
  const topGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.04, 16);
  const legGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8);
  const mat = new THREE.MeshStandardMaterial({color: '#3a2a1a', roughness: 0.8, metalness: 0.1});

  const top = new THREE.Mesh(topGeo, mat);
  top.position.set(0, 0.62, 0);
  top.castShadow = true;
  group.add(top);

  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    const leg = new THREE.Mesh(legGeo, mat);
    leg.position.set(Math.cos(angle) * 0.3, 0.3, Math.sin(angle) * 0.3);
    leg.castShadow = true;
    group.add(leg);
  }

  const cupGeo = new THREE.CylinderGeometry(0.045, 0.04, 0.1, 16, 1, true);
  const cupMat = new THREE.MeshStandardMaterial({color: '#fdf9f6', roughness: 0.3, metalness: 0.1});
  const cup = new THREE.Mesh(cupGeo, cupMat);
  cup.position.set(0.1, 0.66, 0.05);
  cup.castShadow = true;
  group.add(cup);

  return group;
};

const BOOKSHELF = () => {
  const group = new THREE.Group();
  const frameGeo = new THREE.BoxGeometry(2.5, 2.2, 0.35);
  const frameMat = new THREE.MeshStandardMaterial({color: '#2a1f1a', roughness: 0.8, metalness: 0.1});
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.position.set(0, 1.1, -1.75);
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  for (let i = 0; i < 4; i++) {
    const shelfGeo = new THREE.BoxGeometry(2.3, 0.03, 0.3);
    const shelf = new THREE.Mesh(shelfGeo, frameMat);
    shelf.position.set(0, -0.9 + i * 0.6, -1.75);
    shelf.receiveShadow = true;
    group.add(shelf);
  }

  const bookColors = ['#8f6aa8', '#d0532f', '#2f6f73', '#4a2a1e', '#6b5240', '#3d4a66', '#a8443a'];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 8; j++) {
      const bookGeo = new THREE.BoxGeometry(0.03 + Math.random() * 0.03, 0.18, 0.25);
      const bookMat = new THREE.MeshStandardMaterial({
        color: bookColors[Math.floor(Math.random() * bookColors.length)],
        roughness: 0.9, metalness: 0
      });
      const book = new THREE.Mesh(bookGeo, bookMat);
      book.position.set(-1.1 + j * 0.28, -0.9 + i * 0.6 + 0.1, -1.6);
      book.castShadow = true;
      group.add(book);
    }
  }

  return group;
};

const DESK = () => {
  const group = new THREE.Group();
  const topGeo = new THREE.BoxGeometry(1.4, 0.05, 0.7);
  const legGeo = new THREE.BoxGeometry(0.06, 0.7, 0.06);
  const mat = new THREE.MeshStandardMaterial({color: '#3a2a1a', roughness: 0.8, metalness: 0.1});

  const top = new THREE.Mesh(topGeo, mat);
  top.position.set(0, 0.725, 0);
  top.castShadow = true;
  group.add(top);

  const legPositions = [[-0.62, 0.35, -0.3], [0.62, 0.35, -0.3], [-0.62, 0.35, 0.3], [0.62, 0.35, 0.3]];
  legPositions.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, mat);
    leg.position.set(x, y, z);
    leg.castShadow = true;
    group.add(leg);
  });

  const scopeGroup = new THREE.Group();
  const baseGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.04, 12);
  const baseMat = new THREE.MeshStandardMaterial({color: '#2a1f1a', roughness: 0.4, metalness: 0.3});
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.set(0, 0.02, 0);
  scopeGroup.add(base);

  const armGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.15, 8);
  const arm = new THREE.Mesh(armGeo, baseMat);
  arm.position.set(0, 0.115, 0.05);
  scopeGroup.add(arm);

  const lensGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.02, 12);
  const lensMat = new THREE.MeshStandardMaterial({color: '#4a6fa5', roughness: 0.1, metalness: 0.5, transmission: 0.5, transparent: true});
  const lens = new THREE.Mesh(lensGeo, lensMat);
  lens.position.set(0, 0.195, 0.05);
  scopeGroup.add(lens);

  scopeGroup.position.set(-0.3, 0.775, -0.1);
  group.add(scopeGroup);

  const glassesGeo = new THREE.TorusGeometry(0.045, 0.008, 8, 16, Math.PI * 2);
  const glassesMat = new THREE.MeshStandardMaterial({color: '#2a1f1a', roughness: 0.3, metalness: 0.5});
  const glasses1 = new THREE.Mesh(glassesGeo, glassesMat);
  glasses1.position.set(0.15, 0.76, 0.1);
  glasses1.rotation.x = -Math.PI / 2;
  group.add(glasses1);

  const glasses2 = new THREE.Mesh(glassesGeo, glassesMat);
  glasses2.position.set(0.25, 0.76, 0.1);
  glasses2.rotation.x = -Math.PI / 2;
  group.add(glasses2);

  const bridgeGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.06, 8);
  const bridge = new THREE.Mesh(bridgeGeo, glassesMat);
  bridge.position.set(0.2, 0.76, 0.1);
  bridge.rotation.z = Math.PI / 2;
  group.add(bridge);

  return group;
};

const CALENDAR = () => {
  const group = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const pageGeo = new THREE.BoxGeometry(0.4, 0.3, 0.005);
    const pageMat = new THREE.MeshStandardMaterial({
      color: '#fdf9f6',
      roughness: 0.9,
      metalness: 0,
      side: THREE.DoubleSide
    });
    const page = new THREE.Mesh(pageGeo, pageMat);
    page.position.set(0, 1.6, -1.5 + i * 0.006);
    page.castShadow = true;
    group.add(page);
  }
  return group;
};

const WINDOW = () => {
  const group = new THREE.Group();
  const frameGeo = new THREE.BoxGeometry(1.5, 1.2, 0.05);
  const frameMat = new THREE.MeshStandardMaterial({color: '#3a2a1a', roughness: 0.8, metalness: 0.1});
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.position.set(0, 1.3, 0);
  group.add(frame);

  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 2; j++) {
      const paneGeo = new THREE.BoxGeometry(0.68, 0.52, 0.01);
      const paneMat = new THREE.MeshStandardMaterial({
        color: '#87ceeb',
        roughness: 0.1,
        metalness: 0.5,
        transparent: true,
        opacity: 0.6
      });
      const pane = new THREE.Mesh(paneGeo, paneMat);
      pane.position.set(-0.35 + i * 0.7, 1.3, 0.03);
      group.add(pane);
    }
  }
  return group;
};

const ROOM_FLOOR = () => {
  const geo = new THREE.PlaneGeometry(8, 8);
  const mat = new THREE.MeshStandardMaterial({color: '#4a3a2a', roughness: 0.9, metalness: 0});
  const floor = new THREE.Mesh(geo, mat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  return floor;
};

const ROOM_WALLS = () => {
  const group = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({color: '#e8dcc8', roughness: 0.95, metalness: 0});

  const backGeo = new THREE.PlaneGeometry(8, 4);
  const back = new THREE.Mesh(backGeo, wallMat);
  back.position.set(0, 2, -4);
  back.receiveShadow = true;
  group.add(back);

  const sideGeo = new THREE.PlaneGeometry(8, 4);
  const left = new THREE.Mesh(sideGeo, wallMat);
  left.position.set(-4, 2, 0);
  left.rotation.y = Math.PI / 2;
  left.receiveShadow = true;
  group.add(left);

  const right = new THREE.Mesh(sideGeo, wallMat);
  right.position.set(4, 2, 0);
  right.rotation.y = -Math.PI / 2;
  right.receiveShadow = true;
  group.add(right);

  return group;
};

const UPSIDE_DOWN_ROOM = () => {
  // Same room but we'll render it upside down via camera roll
  const group = new THREE.Group();
  group.add(ROOM_FLOOR());
  group.add(ROOM_WALLS());

  const window = WINDOW();
  window.position.set(0, 1.3, -3.95);
  group.add(window);

  const bed = BED();
  bed.position.set(0, 0, 2);
  group.add(bed);

  const table = SIDE_TABLE();
  table.position.set(1.2, 0, 2.5);
  group.add(table);

  const shelf = BOOKSHELF();
  shelf.position.set(-2.5, 0, -3.5);
  group.add(shelf);

  return group;
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const s = st.extra[0] || '';
  const group = new THREE.Group();

  if (s === 'bedroom') {
    // Normal bedroom with window
    group.add(ROOM_FLOOR());
    group.add(ROOM_WALLS());

    const window = WINDOW();
    window.position.set(0, 1.3, -3.95);
    group.add(window);

    const bed = BED();
    bed.position.set(0, 0, 2);
    group.add(bed);

    const table = SIDE_TABLE();
    table.position.set(1.2, 0, 2.5);
    group.add(table);

    const shelf = BOOKSHELF();
    shelf.position.set(-2.5, 0, -3.5);
    group.add(shelf);
  }
  else if (s === 'upside_down_room') {
    // Same room but camera will be rolled 180
    group.add(ROOM_FLOOR());
    group.add(ROOM_WALLS());

    const window = WINDOW();
    window.position.set(0, 1.3, -3.95);
    group.add(window);

    const bed = BED();
    bed.position.set(0, 0, 2);
    group.add(bed);

    const table = SIDE_TABLE();
    table.position.set(1.2, 0, 2.5);
    group.add(table);

    const shelf = BOOKSHELF();
    shelf.position.set(-2.5, 0, -3.5);
    group.add(shelf);
  }
  else if (s === 'portrait') {
    // Portrait background - simple studio backdrop
    const backdropGeo = new THREE.PlaneGeometry(6, 4);
    const backdropMat = new THREE.MeshStandardMaterial({color: '#2a1f1a', roughness: 0.95, metalness: 0});
    const backdrop = new THREE.Mesh(backdropGeo, backdropMat);
    backdrop.position.set(0, 2, -3);
    group.add(backdrop);

    // Year 1896 text (will be rendered via overlay or texture)
    // We'll add a simple plaque
    const plaqueGeo = new THREE.BoxGeometry(0.8, 0.4, 0.05);
    const plaqueMat = new THREE.MeshStandardMaterial({color: '#d0532f', roughness: 0.3, metalness: 0.1});
    const plaque = new THREE.Mesh(plaqueGeo, plaqueMat);
    plaque.position.set(0, 2.8, -2.9);
    group.add(plaque);
  }
  else if (s === 'glasses_closeup') {
    // Desk with scientific instruments
    group.add(ROOM_FLOOR());
    group.add(ROOM_WALLS());

    const desk = DESK();
    desk.position.set(0, 0, 0);
    group.add(desk);

    const shelf = BOOKSHELF();
    shelf.position.set(0, 0, -3.5);
    group.add(shelf);
  }
  else if (s === 'room_props') {
    // Struggle scene - bedroom with props
    group.add(ROOM_FLOOR());
    group.add(ROOM_WALLS());

    const window = WINDOW();
    window.position.set(0, 1.3, -3.95);
    group.add(window);

    const bed = BED();
    bed.position.set(0, 0, 2);
    group.add(bed);

    const table = SIDE_TABLE();
    table.position.set(1.2, 0, 2.5);
    group.add(table);

    const shelf = BOOKSHELF();
    shelf.position.set(-2.5, 0, -3.5);
    group.add(shelf);
  }
  else if (s === 'calendar_flip') {
    // Adapts scene - bedroom with calendar
    group.add(ROOM_FLOOR());
    group.add(ROOM_WALLS());

    const window = WINDOW();
    window.position.set(0, 1.3, -3.95);
    group.add(window);

    const bed = BED();
    bed.position.set(0, 0, 2);
    group.add(bed);

    const table = SIDE_TABLE();
    table.position.set(1.2, 0, 2.5);
    group.add(table);

    const cal = CALENDAR();
    cal.position.set(0, 0, -3.5);
    group.add(cal);
  }
  else if (s === 'final') {
    // Final insight - clean background
    const backdropGeo = new THREE.PlaneGeometry(6, 4);
    const backdropMat = new THREE.MeshStandardMaterial({color: '#2a1f1a', roughness: 0.95, metalness: 0});
    const backdrop = new THREE.Mesh(backdropGeo, backdropMat);
    backdrop.position.set(0, 2, -3);
    group.add(backdrop);
  }

  return <primitive object={group} />;
};

export const SetAfter: React.FC<P> = () => null;

export type {Stage} from './stage';