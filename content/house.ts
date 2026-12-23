import type { StaticImageData } from "next/image";

import ambienteFlexible from "@/assets/renders/ambiente-flexible.jpg";
import bano from "@/assets/renders/bano.jpg";
import cochera from "@/assets/renders/cochera.jpg";
import cocina from "@/assets/renders/cocina.jpg";
import dormitorioPrincipal from "@/assets/renders/dormitorio-principal.jpg";
import dormitorio from "@/assets/renders/dormitorio.jpg";
import estarAlto from "@/assets/renders/estar-alto.jpg";
import estarComedor from "@/assets/renders/estar-comedor.jpg";

import contrafachada from "@/assets/planos/contrafachada.webp";
import corteAA from "@/assets/planos/corte-a-a.webp";
import corteBB from "@/assets/planos/corte-b-b.webp";
import fachada from "@/assets/planos/fachada.webp";
import plantaAlta from "@/assets/planos/planta-alta.webp";
import plantaBaja from "@/assets/planos/planta-baja.webp";

export type FloorId = "ground" | "upper";

export type RoomId =
  | "estar-comedor"
  | "cocina"
  | "dormitorio-principal"
  | "cochera"
  | "estar-alto"
  | "dormitorio"
  | "bano"
  | "ambiente-flexible";

export type SheetId =
  | "planta-baja"
  | "planta-alta"
  | "corte-a-a"
  | "corte-b-b"
  | "fachada"
  | "contrafachada";

export type Room = {
  id: RoomId;
  floor: FloorId;
  image: StaticImageData;
  /** Medidas interiores en metros, tomadas de las cotas del plano. */
  size: [number, number];
  /** Contorno del ambiente sobre la planta, en píxeles de la lámina. */
  outline: string;
  /** Punto desde el que se ve el render. 0° mira hacia arriba del plano. */
  camera: { x: number; y: number; heading: number };
};

export const floorPlans: Record<FloorId, StaticImageData> = {
  ground: plantaBaja,
  upper: plantaAlta,
};

/** Ambientes en el orden en que se recorren al entrar a la casa. */
export const rooms: Room[] = [
  {
    id: "estar-comedor",
    floor: "ground",
    image: estarComedor,
    size: [3.11, 6.33],
    outline: "544,166 774,166 774,900 544,900",
    camera: { x: 636, y: 872, heading: 0 },
  },
  {
    id: "cocina",
    floor: "ground",
    image: cocina,
    size: [4, 3.62],
    outline: "188,166 544,166 544,432 188,432",
    camera: { x: 522, y: 410, heading: -34 },
  },
  {
    id: "dormitorio-principal",
    floor: "ground",
    image: dormitorioPrincipal,
    size: [3.36, 2.9],
    outline: "288,687 536,687 536,900 288,900",
    camera: { x: 518, y: 884, heading: -58 },
  },
  {
    id: "cochera",
    floor: "ground",
    image: cochera,
    size: [3.01, 5.76],
    outline: "58,166 180,166 180,560 280,560 280,984 58,984",
    camera: { x: 98, y: 962, heading: 12 },
  },
  {
    id: "estar-alto",
    floor: "upper",
    image: estarAlto,
    size: [5.55, 5.37],
    outline: "177,589 774,589 774,985 364,985 364,755 177,755",
    camera: { x: 664, y: 612, heading: 212 },
  },
  {
    id: "dormitorio",
    floor: "upper",
    image: dormitorio,
    size: [3.15, 3.23],
    outline: "540,343 774,343 774,580 540,580",
    camera: { x: 562, y: 558, heading: 42 },
  },
  {
    id: "bano",
    floor: "upper",
    image: bano,
    size: [1.5, 2.08],
    outline: "58,439 168,439 168,592 58,592",
    camera: { x: 160, y: 500, heading: 270 },
  },
  {
    id: "ambiente-flexible",
    floor: "upper",
    image: ambienteFlexible,
    size: [4.04, 3.6],
    outline: "58,719 168,719 168,764 356,764 356,985 58,985",
    camera: { x: 338, y: 940, heading: 288 },
  },
];

export const sheets: { id: SheetId; image: StaticImageData }[] = [
  { id: "planta-baja", image: plantaBaja },
  { id: "planta-alta", image: plantaAlta },
  { id: "corte-a-a", image: corteAA },
  { id: "corte-b-b", image: corteBB },
  { id: "fachada", image: fachada },
  { id: "contrafachada", image: contrafachada },
];
