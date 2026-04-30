/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un nodo de detalles de entrada con existencia de las presentaciones con método de inventario manual del documento a surtir.
 */
export interface NodoDetallesDeEntradaDocumentoParaSurtir 
{
   hash?:string;

   caducidad_fecha?:string;

   lote?:string;

   numero_de_serie?:string;

   existencia:number;

   cantidad_surtida:number;
}