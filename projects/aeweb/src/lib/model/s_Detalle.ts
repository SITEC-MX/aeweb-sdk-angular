/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un detalle (sin id).
 */
export interface s_Detalle 
{
   documento_id?:number;

   presentacion_id?:number;

   documentoconcepto_id?:number;

   codigo?:string;

   concepto?:string;

   cantidad?:number;

   precio?:number;

   precio_con_impuestos?:number;

   pdescuento?:number;

   descuento?:number;

   esquemaimpuesto_id?:number;

   esquemaimpuesto_nombre_corto?:string;

   objetoimpuesto_id?:number;

   subtotal?:number;

   impuestos?:number;

   total?:number;

   costo?:number;

   costo_total?:number;

   putilidad?:number;

   utilidad?:number;

   unidad?:string;

   sat_clave?:string;

   sat_unidad?:string;

   documentopagado_id?:number;

   cantidad_surtida?:number;

   caducidad_fecha?:string|Fecha;

   lote?:string;

   numero_de_serie?:string;

   existencia?:number;

   almacen_id?:number;

   unidades_desplazadas?:number;

   unidades_devueltas?:number;

   devolucion_detalle_id?:number;

   devolucion_unidad_desplazada_id?:number;
}