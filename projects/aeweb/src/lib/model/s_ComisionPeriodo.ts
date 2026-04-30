/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un periodo de comisión (sin id, activo ni bloqueado).
 */
export interface s_ComisionPeriodo 
{
   /**
    * Nombre del periodo de comisión
    */
   nombre?:string;

   /**
    * Fecha inicial del periodo
    */
   fecha_inicial?:string|Fecha;

   /**
    * Fecha final del periodo
    */
   fecha_final?:string|Fecha;
}