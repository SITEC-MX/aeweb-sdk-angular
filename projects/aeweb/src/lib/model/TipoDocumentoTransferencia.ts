/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un tipo de documento de transferencia.
 */
export interface TipoDocumentoTransferencia 
{
   id?:number;

   /**
    * Nombre del tipo de documento
    */
   nombre?:string;

   receptor_tipo?:number;

   tiene_cfdi?:boolean;

   precio?:number;

   disponible_para_usuario?:boolean;

   accion_inventario?:number;

   usar_rfc_generico?:boolean;
}