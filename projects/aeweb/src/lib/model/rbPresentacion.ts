/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { s_PresentacionPrecio } from "./s_PresentacionPrecio";
import { s_PresentacionGrupo } from "./s_PresentacionGrupo";
import { s_PresentacionPaquete } from "./s_PresentacionPaquete";
import { rbCampoAdicionalInformacion } from "./rbCampoAdicionalInformacion";

/**
 * Encapsula la información enviada de una presentación.
 */
export interface rbPresentacion 
{
   /**
    * Nombre de la presentación
    */
   nombre?:string;

   /**
    * Código de la presentación
    */
   codigo:string;

   producto_id:number;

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

   unidad_entrada:string;

   unidad_salida:string;

   factor_unidades:number;

   /**
    * ¿La presentación tiene número de serie?
    */
   numero_de_serie?:boolean;

   /**
    * ¿La presentación tiene lote?
    */
   lote?:boolean;

   esquemaimpuesto_id?:number;

   precio_compra:number;

   precio_minimo:number;

   moneda_id:number;

   metodo_costo?:number;

   metodo_inventario?:number;

   comentarios?:string;

   sat_unidad?:string;

   sat_clave?:string;

   imagenprincipal_url?:string;

   publicado?:boolean;

   precios?:s_PresentacionPrecio[];

   grupos?:s_PresentacionGrupo[];

   paquete?:s_PresentacionPaquete[];

   ext_campos_adicionales?:rbCampoAdicionalInformacion[];

   importancia?:number;

   destacado?:boolean;
}