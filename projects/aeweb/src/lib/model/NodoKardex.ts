/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información del Kardex
 */
export interface NodoKardex 
{
   /**
    * ID de la presentación
    */
   presentacion_id:number;

   /**
    * Número de registro de la presentación
    */
   consecutivo_presentacion:number;

   /**
    * ID del documento
    */
   documento_id?:number;

   /**
    * Tipo del movimiento
    */
   tipo?:string;

   /**
    * Cantidad de la presentación utilizada en el documento
    */
   cantidad:number;

   total?:number;

   existencia_inicial?:number;

   existencia_final?:number;
}