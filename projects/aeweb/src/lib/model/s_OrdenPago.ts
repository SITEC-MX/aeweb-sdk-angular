/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una orden de pago (sin id, activo ni bloqueado).
 */
export interface s_OrdenPago 
{
   fecha_creacion?:string|Fecha;

   empleadocreador_id?:number;

   fecha_documento?:string;

   total?:string;

   documento_id?:number;

   facturarecibida_id?:number;

   empleadopagador_id?:number;

   fecha_pago?:string|Fecha;

   fecha_programada_pago?:string|Fecha;
}