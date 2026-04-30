/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Información de un nodo del reporte por surtir
 */
export interface NodoReportePorSurtir 
{
   /**
    * ID del almacén del nodo
    */
   almacen_id:number;

   /**
    * ID de la presentación del nodo
    */
   presentacion_id:number;

   /**
    * Existencia en el almacén
    */
   existencia:number;

   /**
    * Unidades por surtir
    */
   por_surtir:number;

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
}