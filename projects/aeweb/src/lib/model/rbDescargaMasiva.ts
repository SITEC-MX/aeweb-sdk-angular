/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información enviada de una solicitud de descarga masiva.
 */
export interface rbDescargaMasiva 
{
   /**
    * Fecha de inicial del periodo solicitado
    */
   fecha_inicial?:string|Fecha;

   /**
    * Fecha de final del periodo solicitado
    */
   fecha_final?:string|Fecha;
}