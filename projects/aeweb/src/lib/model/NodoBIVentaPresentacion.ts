/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información de un nodo de la respuesta de PresentacionVenta.
 */
export interface NodoBIVentaPresentacion 
{
   almacen_id:number;

   almacen_nombre:string;

   marca_id?:number;

   marca_nombre?:string;

   producto_id:number;

   producto_nombre:string;

   presentacion_id:number;

   presentacion_nombre:string;

   empleado_id?:number;

   empleado_nombre?:string;

   fecha:string|Fecha;

   venta_unidades:number;

   venta_importe:number;
}