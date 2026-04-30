/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de una categoría (sin id, activo ni bloqueado).
 */
export interface s_Categoria 
{
   /**
    * Nombre de la categoría
    */
   nombre?:string;

   /**
    * Nombre de la categoría
    */
   url?:string;

   /**
    * ¿Publicado en sitio web?
    */
   publicado?:boolean;

   importancia?:number;
}