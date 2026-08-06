/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de una dirección (sin id, activo ni bloqueado).
 */
export interface s_Direccion 
{
   nombre?:string;

   calle?:string;

   noext?:string;

   noint?:string;

   colonia?:string;

   municipio?:string;

   estado?:string;

   pais?:string;

   cp?:string;

   latitud?:number;

   longitud?:number;
}