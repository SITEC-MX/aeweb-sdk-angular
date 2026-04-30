/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

export interface NodoTiempoCobranza 
{
   documentocobro_id:number;

   documentocobro_fecha_emision:string;

   documentocobro_folio:string;

   documentocobrado_id:number;

   documentocobrado_folio:string;

   documentocobrado_fecha_emision:string;

   cliente_id:number;

   cliente_nombre:string;

   empleado_id?:number;

   empleado_nombre?:string;

   monto_cobrado?:number;

   documentocobrado_total:number;
}