/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un tipo de una asistencia (sin id, activo ni bloqueado).
 */
export interface s_RHAsistencia 
{
   fecha?:string|Fecha;

   empleado_id?:number;

   inicio_jornada?:string|Fecha;

   fin_jornada?:string|Fecha;

   minutos_trabajados?:number;

   inconsistente?:boolean;

   inconsistencias?:string;
}