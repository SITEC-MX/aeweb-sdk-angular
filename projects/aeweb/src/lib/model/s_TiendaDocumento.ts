/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un documento (sin id, activo ni bloqueado).
 */
export interface s_TiendaDocumento 
{
   /**
    * Folio del documento
    */
   folio?:string;

   /**
    * Referencia del documento
    */
   referencia?:string;

   /**
    * Nombre del receptor al momento de crear el documento
    */
   receptor_nombre?:string;

   /**
    * RFC del receptor al momento de crear el documento
    */
   receptor_rfc?:string;

   /**
    * Total del documento
    */
   total?:number;

   /**
    * Adeudo del documento
    */
   adeudo?:number;

   aleatorio?:string;
}