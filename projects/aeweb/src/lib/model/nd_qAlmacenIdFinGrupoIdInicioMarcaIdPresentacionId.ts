/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

export interface nd_qAlmacenIdFinGrupoIdInicioMarcaIdPresentacionId 
{
   /**
    * ID del almacén del que se generará el Kardex
    */
   almacen_id:number;

   /**
    * Fecha final del Kardex
    */
   fin:string;

   /**
    * ID del grupo de presentaciones
    */
   grupo_id?:number;

   /**
    * Fecha inicial del Kardex
    */
   inicio:string;

   /**
    * ID de la marca
    */
   marca_id?:number;

   /**
    * ID de la presentación
    */
   presentacion_id?:number;
}