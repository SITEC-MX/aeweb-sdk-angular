/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una asignación de ruta (sin id, activo ni bloqueado).
 */
export interface s_RutaAsignacion 
{
   nombre?:string;

   ruta_id?:number;

   almacen_id?:number;

   empleado_id?:number;

   vehiculo_id?:number;

   fecha_asignacion?:string|Fecha;

   fecha_inicio?:string|Fecha;

   fecha_fin?:string|Fecha;

   tipopermiso_id?:number;

   tipopermiso_numero?:string;

   revisado?:boolean;
}