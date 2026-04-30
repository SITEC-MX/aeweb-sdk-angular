/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de una presentación utilizada en el Kardex
 */
export interface NodoKardexPresentacion 
{
   /**
    * ID de la presentación
    */
   presentacion_id:number;

   /**
    * Código de la presentación
    */
   presentacion_codigo:string;

   /**
    * Nombre del producto
    */
   producto_nombre:string;

   /**
    * Nombre de la presentación
    */
   presentacion_nombre:string;

   /**
    * Código agrupador del SAT
    */
   sat_clave?:string;

   /**
    * Código agrupador del SAT
    */
   impuesto_nombre?:string;

   /**
    * Nombre corto del esquema de impuestos
    */
   esquemaimpuesto_nombre_corto?:string;
}