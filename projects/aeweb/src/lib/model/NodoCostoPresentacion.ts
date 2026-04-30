/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información del cobro realizado por marca en el documento
 */
export interface NodoCostoPresentacion 
{
   presentacion_id?:number;

   presentacion_codigo:string;

   producto_nombre:string;

   presentacion_nombre:string;

   almacen_id:number;

   almacen_nombre:string;

   marca_id?:number;

   marca_nombre?:string;

   costo:number;
}