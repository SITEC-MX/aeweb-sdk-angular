/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información básica de un tipo de documento.
 */
export interface TipoDocumentoBasico 
{
   /**
    * Nombre del tipo de documento
    */
   nombre?:string;

   precio?:number;

   modificable?:boolean;

   cancelable?:boolean;

   tiene_cfdi?:boolean;

   divisible?:boolean;
}