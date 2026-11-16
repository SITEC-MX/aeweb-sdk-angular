/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un movimiento de estado de cuenta (sin id, activo ni bloqueado).
 */
export interface s_MovimientoEstadoCuenta 
{
   estadocuenta_id?:number;

   fecha?:string|Fecha;

   concepto?:string;

   cargo?:number;

   abono?:number;

   documento_id?:number;

   ignorado?:boolean;
}