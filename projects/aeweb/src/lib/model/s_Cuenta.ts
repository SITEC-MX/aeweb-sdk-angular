/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de una cuenta contable (sin id, activo ni bloqueado).
 */
export interface s_Cuenta 
{
   /**
    * ID de la cuenta padre
    */
   cuentapadre_id?:number;

   /**
    * Número de cuenta
    */
   numero?:string;

   /**
    * Nombre de la cuenta
    */
   nombre?:string;

   /**
    * Descripción de la cuenta
    */
   descripcion?:string;

   /**
    * ID de la cuenta padre
    */
   balance?:number;
}