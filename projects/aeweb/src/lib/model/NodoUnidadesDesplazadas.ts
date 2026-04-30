/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

export interface NodoUnidadesDesplazadas 
{
   unidaddesplazada_id:number;

   documento_id:number;

   detalle_id:number;

   unidades_desplazadas:number;

   documento_emision_fecha?:string;

   documento_folio?:string;

   proveedor_id:number;

   proveedor_nombre:string;

   presentacion_id?:number;

   concepto:string;

   lote?:string;

   caducidad_fecha?:string;

   numero_de_serie?:string;

   cliente_nombre:string;

   cliente_calle?:string;

   cliente_municipio?:string;

   cliente_estado?:string;

   cliente_pais?:string;

   documento_entrada_id:number;

   documento_entrada_folio:string;
}