/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información del resumen de una comisión de usuario.
 */
export interface s_ResumenComision 
{
   /**
    * Nombre de la comisión
    */
   nombre:string;

   /**
    * Objetivo de la comisión
    */
   objetivo:number;

   /**
    * Monto logrado
    */
   logrado:number;

   /**
    * Comisión obtenida
    */
   comision:number;

   /**
    * Código de la moneda
    */
   moneda_codigo:string;
}