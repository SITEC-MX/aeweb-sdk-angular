/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información del reporte de conducción.
 */
export interface s_ReporteConduccion 
{
   vehiculo_id?:number;

   fecha_reporte?:string|Fecha;

   hora_inicio?:string|Fecha;

   hora_fin?:string|Fecha;

   km_recorridos?:number;

   kmh_promedio?:number;

   kmh_maximo?:number;

   kmh_limite?:number;

   kmh_limite_conteo?:number;

   aleatorio?:string;
}