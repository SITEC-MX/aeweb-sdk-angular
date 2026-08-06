/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de una presentación (sin id, activo ni bloqueado).
 */
export interface s_Presentacion 
{
   /**
    * Nombre de la presentación
    */
   nombre?:string;

   /**
    * URL de la presentación
    */
   url?:string;

   /**
    * Código de la presentación
    */
   codigo?:string;

   producto_id?:number;

   posicion_almacen?:string;

   tiempo_surtido?:number;

   /**
    * Masa en gramos
    */
   peso?:number;

   /**
    * Volumen en centímetros cúbicos
    */
   volumen?:number;

   unidad_entrada?:string;

   unidad_salida?:string;

   factor_unidades?:number;

   /**
    * ¿La presentación tiene número de serie?
    */
   numero_de_serie?:boolean;

   /**
    * ¿La presentación tiene lote?
    */
   lote?:boolean;

   esquemaimpuesto_id?:number;

   precio_compra?:number;

   precio_compra_fecha?:string|Fecha;

   precio_minimo?:number;

   precio_minimo_fecha?:string|Fecha;

   moneda_id?:number;

   metodo_costo?:number;

   metodo_inventario?:number;

   comentarios?:string;

   sat_unidad?:string;

   sat_clave?:string;

   imagenprincipal_url?:string;

   imagenprincipal_version?:number;

   imagenprincipal_repositorio?:number;

   imagenprincipal_procesada?:boolean;

   publicado?:boolean;

   importancia?:number;

   destacado?:boolean;

   campos_adicionales?:string;
}