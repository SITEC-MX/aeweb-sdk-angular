/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un detalle de documento.
 */
export interface DocumentoDetallePublico 
{
   cantidad:number;

   codigo?:string;

   concepto:string;

   precio?:number;

   pdescuento:number;

   descuento:number;

   esquemaimpuesto_id?:number;

   impuestos_total:number;

   total:number;

   pago?:number;
}