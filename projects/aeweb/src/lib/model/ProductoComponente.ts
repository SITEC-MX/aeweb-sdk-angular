/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un componente de producto.
 */
export interface ProductoComponente 
{
   /**
    * ID del producto_componenteproducto
    */
   id?:number;

   /**
    * Comentarios sobre el componente de producto
    */
   comentarios?:string;

   /**
    * ID del componente del producto
    */
   componenteproducto_id:number;

   /**
    * Campo solo de lectura. Nombre del componente del producto
    */
   componenteproducto_nombre?:string;
}