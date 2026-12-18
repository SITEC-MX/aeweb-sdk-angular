/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de una autorización para superar el límite de crédito mediante TPV. (sin id, activo ni bloqueado).
 */
export interface s_AutorizacionLimiteCredito 
{
   fecha?:string|Fecha;

   monto:number;

   solicitante_id:number;

   autorizador_id:number;

   documento_id?:number;

   vigente:boolean;
}