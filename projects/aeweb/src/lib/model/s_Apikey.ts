/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de una Apikey (sin id, activo ni bloqueado).
 */
export interface s_Apikey 
{
   /**
    * Nombre del Apikey
    */
   nombre?:string;

   usuario_id?:number;

   sistema?:string;

   serie?:string;

   documentos_enviados?:number;

   visitas_enviadas?:number;

   cobros_enviados?:number;

   asignado?:boolean;
}