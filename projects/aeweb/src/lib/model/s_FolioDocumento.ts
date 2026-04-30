/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un folio de documento (sin id, activo ni bloqueado).
 */
export interface s_FolioDocumento 
{
   /**
    * Nombre del folio del documento
    */
   nombre?:string;

   /**
    * ID del tipo del documento aplicable
    */
   tipodocumento_id?:number;

   /**
    * Orden de aplicación
    */
   orden?:number;

   /**
    * Serie del documento
    */
   serie?:string;

   /**
    * Folio inicial
    */
   inicial?:number;

   /**
    * Folio final
    */
   final?:number;

   /**
    * Nombre del Hreflang
    */
   actual?:number;

   /**
    * Nombre del Hreflang
    */
   almacen_id?:number;
}