/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";
export interface NodoDocumentoSurtido 
{
   id:number;

   emision_fecha:string|Fecha;

   folio:string;

   receptor_id:number;

   receptor_nombre:string;

   fecha_surtido?:string|Fecha;

   empleadosurtidor_id?:number;

   empleadosurtidor_nombre?:string;

   fecha_revision?:string|Fecha;

   empleadorevisor_id?:number;

   empleadorevisor_nombre?:string;
}