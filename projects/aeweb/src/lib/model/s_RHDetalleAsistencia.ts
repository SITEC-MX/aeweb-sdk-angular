/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un detalle de asistencia (sin id, activo ni bloqueado).
 */
export interface s_RHDetalleAsistencia 
{
   asistencia_id?:number;

   fecha?:string|Fecha;

   tipo?:number;

   latitud?:number;

   longitud?:number;

   origen?:string;

   ip?:string;
}