/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Fecha } from "./Fecha";

/**
 * Encapsula la información base de un documento (sin id, activo ni bloqueado).
 */
export interface s_Documento 
{
   /**
    * ¿Vigente?
    */
   vigente?:boolean;

   /**
    * Fecha límite de vigencia del documento
    */
   fecha_vigencia?:string|Fecha;

   tipodocumento_id?:number;

   /**
    * Subtipo relacionado al tipo de documento
    */
   tipodocumento_subtipo?:number;

   /**
    * Tiempo de creación del documento
    */
   creacion_fecha?:string|Fecha;

   /**
    * Fecha de emisión del documento
    */
   emision_fecha?:string|Fecha;

   /**
    * Fecha de pago documento tipo Cobro o Abono
    */
   pago_fecha?:string|Fecha;

   /**
    * Tiempo de cancelación del documento
    */
   cancelacion_fecha?:string|Fecha;

   /**
    * ID del almacén donde se emitió el documento
    */
   almacen_id?:number;

   /**
    * ID del almacén que recibe el documento
    */
   almacenreceptor_id?:number;

   /**
    * Folio del documento
    */
   folio?:string;

   /**
    * Referencia del documento
    */
   referencia?:string;

   /**
    * ID del método de pago
    */
   metodopago_id?:number;

   /**
    * ID del receptor del documento
    */
   receptor_id?:number;

   /**
    * Nombre del receptor al momento de crear el documento
    */
   receptor_nombre?:string;

   /**
    * RFC del receptor al momento de crear el documento
    */
   receptor_rfc?:string;

   /**
    * ID del esquema de precio del documento
    */
   esquemaprecio_id?:number;

   /**
    * ID de la moneda del documento
    */
   moneda_id?:number;

   /**
    * Tipo de cambio de la divisa del documento respecto a la moneda de la empresa
    */
   tipo_cambio?:number;

   /**
    * ID de la forma de pago del documento
    */
   formapago_id?:number;

   /**
    * Subtotal del documento
    */
   subtotal?:number;

   /**
    * Monto del descuento aplicado
    */
   descuento?:number;

   /**
    * Monto de los impuestos del documento
    */
   impuestos?:number;

   /**
    * Total del documento
    */
   total?:number;

   /**
    * Adeudo del documento
    */
   adeudo?:number;

   /**
    * Utilidad del documento
    */
   utilidad?:number;

   /**
    * Comentarios sobre el documento
    */
   comentarios?:string;

   /**
    * Compromiso del cliente ante el documento
    */
   compromiso?:string;

   usuario_id?:number;

   empleado_id?:number;

   direccionfacturacion_id?:number;

   cfdi_id?:number;

   documentounido_id?:number;

   documentoanterior_id?:number;

   documentosiguiente_id?:number;

   documentorelacionado_id?:number;

   transferencia_autorizada?:boolean;

   empleadoautorizador_id?:number;

   fecha_autorizacion?:string|Fecha;

   esta_surtido?:boolean;

   empleadosurtidor_id?:number;

   fecha_surtido?:string|Fecha;

   esta_revisado?:boolean;

   empleadorevisor_id?:number;

   fecha_revision?:string|Fecha;

   fecha_esperada_cobro?:string|Fecha;

   creacion_latitud?:number;

   creacion_longitud?:number;

   aleatorio?:string;

   rastreo?:string;

   ruta_asignacion_id?:number;

   ruta_asignacion_aprobado?:number;

   facturarecibida_id?:number;

   autorizacion_id?:number;

   traspaso_id?:number;

   envioalmacen_id?:number;

   facturaglobal_id?:number;

   fecha_primer_cobro?:string|Fecha;

   fecha_ultimo_cobro?:string|Fecha;

   fecha_cobro_total?:string|Fecha;

   formapago_cobro_id?:number;

   generando_pdf?:boolean;

   movimiento_id?:number;

   conceptos_resumen?:string;
}