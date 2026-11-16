/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información adicional de un documento.
 */
export interface s_DocumentoJoin 
{
   almacen_nombre?:string;

   empleado_nombre?:string;

   empleadosurtidor_nombre?:string;

   empleadorevisor_nombre?:string;

   formapago_nombre?:string;

   moneda_codigo?:string;

   documentoanterior_tipodocumento_id?:number;

   documentosiguiente_folio?:string;

   documentounido_folio?:string;

   tipodocumento_nombre?:string;

   tipodocumento_accion_inventario?:string;

   tipodocumento_precio?:number;

   tipodocumento_tiene_cfdi?:boolean;

   tipodocumento_requiere_autorizacion?:boolean;

   tipodocumento_tipo?:number;

   direccionfacturacion_calle?:string;

   direccionfacturacion_municipio?:string;

   direccionfacturacion_estado?:string;

   direccionfacturacion_pais?:string;

   formapago_cobro_nombre?:string;
}