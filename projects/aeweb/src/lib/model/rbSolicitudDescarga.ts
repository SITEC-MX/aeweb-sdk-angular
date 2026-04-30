/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de una solicitud de descarga.
 */
export interface rbSolicitudDescarga 
{
   fecha_inicio:string|Fecha;

   fecha_fin:string|Fecha;

   emisor_rfc?:string;

   incluir_pdf?:boolean;
}