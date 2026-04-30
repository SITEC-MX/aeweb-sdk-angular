/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de una categoría asociada a un producto.
 */
export interface ProductoCategoria 
{
   /**
    * ID de la categoría
    */
   categoria_id:number;

   /**
    * Campo solo de lectura. Nombre de la categoría
    */
   categoria_nombre?:string;
}