/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información del cobro realizado por marca en el documento
 */
export interface NodoUtilidadPorDetalle 
{
   detalle_id:number;

   documento_id:number;

   documento_folio?:string;

   documento_receptor_nombre?:string;

   presentacion_id:number;

   codigo?:string;

   concepto?:string;

   cantidad:number;

   pdescuento:number;

   total:number;

   impuestos:number;

   costo_total?:number;

   putilidad?:number;

   utilidad?:number;
}