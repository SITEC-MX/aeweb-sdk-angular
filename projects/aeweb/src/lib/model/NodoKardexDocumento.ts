/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un documento utilizado en el Kardex
 */
export interface NodoKardexDocumento 
{
   /**
    * ID del documento
    */
   id:number;

   /**
    * ID del tipo de documento
    */
   tipodocumento_id?:number;

   /**
    * Fecha de emisión del documento
    */
   emision_fecha:string;

   /**
    * Folio del documento
    */
   folio?:string;

   /**
    * UUID del CFDI asociado al documento
    */
   uuid?:string;
}