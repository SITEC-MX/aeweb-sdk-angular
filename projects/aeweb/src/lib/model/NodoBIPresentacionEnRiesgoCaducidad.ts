/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de un nodo de una presentación con caducidad.
 */
export interface NodoBIPresentacionEnRiesgoCaducidad 
{
   presentacion_id:number;

   concepto:string;

   existencia:number;

   caducidad_fecha:string|Fecha;

   documento_emision_fecha:string|Fecha;

   documento_folio:string;

   documento_almacen_id:number;

   documento_almacen_nombre:string;
}