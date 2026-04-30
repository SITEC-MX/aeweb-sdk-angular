/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una solicitud de descarga de facturas recibidas (sin id).
 */
export interface s_SolicitudDescarga 
{
   fecha_programacion?:string|Fecha;

   fecha_inicio?:string|Fecha;

   fecha_fin?:string|Fecha;

   emisor_rfc?:string;

   usuario_id?:number;

   incluir_pdf?:boolean;

   aleatorio?:string;

   numero_cfdi?:number;

   procesado?:boolean;

   zip_url?:string;

   zip_repositorio?:number;
}