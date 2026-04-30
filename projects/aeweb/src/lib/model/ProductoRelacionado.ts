/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un producto relacionado.
 */
export interface ProductoRelacionado 
{
   /**
    * ID del producto_relacionado
    */
   id?:number;

   /**
    * ID del producto relacionado
    */
   productorelacionado_id:number;

   /**
    * Campo solo de lectura. Nombre del producto relacionado
    */
   productorelacionado_nombre?:string;

   /**
    * Tipo de la relación
    */
   tipo:number;
}