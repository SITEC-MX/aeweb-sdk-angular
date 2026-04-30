/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un producto (sin id, activo ni bloqueado).
 */
export interface s_Producto 
{
   /**
    * Nombre del producto
    */
   nombre?:string;

   /**
    * ID de la marca
    */
   marca_id?:number;

   /**
    * Tipo de producto
    */
   tipo?:number;

   /**
    * ¿Tiene caducidad?
    */
   caducidad?:boolean;

   /**
    * Componentes del producto separados por coma
    */
   componentes?:string;

   /**
    * Componentes del producto con contenido separados por coma
    */
   componentes_contenido?:string;

   /**
    * Palabras clave del producto separados por coma
    */
   palabrasclave?:string;

   /**
    * Resumen del producto
    */
   resumen?:string;

   /**
    * Información del producto
    */
   informacion?:string;

   /**
    * Versión del registro
    */
   informacion_version?:number;

   campos_adicionales?:string;

   categorias?:string;
}