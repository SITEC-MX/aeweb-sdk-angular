/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un formato de documento (sin id, activo ni bloqueado).
 */
export interface s_FormatoDocumento 
{
   /**
    * Nombre del tipo de documento
    */
   nombre?:string;

   orientacion?:number;

   encabezado?:string;

   encabezado_altura?:number;

   detalle?:string;

   detalle_altura?:number;

   subdetalle?:string;

   subdetalle_altura?:number;

   piepagina?:string;

   piepagina_altura?:number;

   pieparcial?:string;

   pieparcial_altura?:number;
}