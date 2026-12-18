/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una comunicación con un Contacto (sin id, activo ni bloqueado).
 */
export interface s_Comunicacion 
{
   tipo?:number;

   fecha?:string|Fecha;

   destinatario?:string;

   resumen?:string;
}