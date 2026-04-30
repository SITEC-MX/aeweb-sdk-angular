/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de una fecha.
 */
export interface Fecha
{
   /**
    * Cadena con la fecha en formato Y-m-d h:i:s
    */
   date:string;

   /**
    * Tipo de la zona horaria
    */
   timezone_type:number;

   /**
    * Zona horaria
    */
   timezone:string;
}