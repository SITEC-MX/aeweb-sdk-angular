/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una solicitud de descarga masiva (sin id, activo ni bloqueado).
 */
export interface s_DescargaMasiva 
{
   /**
    * Fecha de solicitud
    */
   fecha_solicitud?:string|Fecha;

   /**
    * Fecha de inicial del periodo solicitado
    */
   fecha_inicial?:string|Fecha;

   /**
    * Fecha de final del periodo solicitado
    */
   fecha_final?:string|Fecha;

   /**
    * Fecha de respuesta de la solicitud
    */
   fecha_resultado?:string|Fecha;

   /**
    * ID de la solicutud en Mpsoft.CFDI
    */
   cfdi_dm_id?:number;

   /**
    * ¿Solicitud respondida con éxito?
    */
   exito?:boolean;

   /**
    * Número de archivos .xml descargados
    */
   cfdi_descargados?:number;
}