/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoConduccionDetalle } from "./NodoConduccionDetalle";

/**
 * Encapsula la información del reporte de conducción.
 */
export interface ReporteConduccion 
{
   fecha_reporte?:string;

   hora_inicio?:string;

   hora_fin?:string;

   km_recorridos?:number;

   kmh_promedio?:number;

   kmh_maximo?:number;

   kmh_limite?:number;

   kmh_limite_conteo?:number;

   aleatorio?:string;

   detalles?:NodoConduccionDetalle[];
}