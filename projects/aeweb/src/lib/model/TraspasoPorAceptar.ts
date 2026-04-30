/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de un cobro por aplicar.
 */
export interface TraspasoPorAceptar 
{
   id?:number;

   emision_fecha?:string|Fecha;

   folio?:string;

   referencia?:string;

   receptor_nombre?:string;

   total?:number;

   moneda_codigo?:string;

   almacen_nombre?:string;

   almacenreceptor_nombre?:string;
}