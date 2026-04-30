/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de una marca (sin id, activo ni bloqueado).
 */
export interface s_Marca 
{
   /**
    * Nombre de la marca
    */
   nombre?:string;

   /**
    * URL de la marca
    */
   url?:string;

   /**
    * URL del logotipo de la marca
    */
   logotipo_url?:string;

   logotipo_repositorio?:number;

   /**
    * ¿Publicado en sitio web?
    */
   publicado?:boolean;

   importancia?:number;
}