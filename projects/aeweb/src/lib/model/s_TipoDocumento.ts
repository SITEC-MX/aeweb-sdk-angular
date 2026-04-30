/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un tipo de documento (sin id, activo ni bloqueado).
 */
export interface s_TipoDocumento 
{
   /**
    * Nombre del tipo de documento
    */
   nombre?:string;

   tipo?:number;

   accion_inventario?:number;

   receptor_tipo?:number;

   modificable?:boolean;

   tiene_cfdi?:boolean;

   disponible_para_usuario?:boolean;

   tipocomprobante_id?:number;

   precio?:number;

   requiere_autorizacion?:boolean;

   formato_id?:number;

   notificar_nuevo?:boolean;

   notificar_transferencia?:boolean;

   email_asunto?:string;

   email_cuerpo?:string;

   publico?:boolean;

   permitir_cobro?:boolean;

   cancelable?:boolean;

   unible?:boolean;

   divisible?:boolean;

   vigencia?:number;

   usar_rfc_generico?:boolean;

   requisito_creacion?:boolean;

   requisito_cancelacion?:boolean;

   forzar_inventario_manual?:boolean;
}