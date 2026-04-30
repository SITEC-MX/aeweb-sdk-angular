/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Contiene la información pública de un documento
 */
export interface DocumentoPublico 
{
   id:number;

   activo:boolean;

   folio:string;

   referencia?:string;

   emision_fecha?:string|Fecha;

   moneda_id:number;

   subtotal:number;

   impuestos:number;

   descuento:number;

   total:number;

   adeudo:number;

   permitir_cobros_en_linea:boolean;
}