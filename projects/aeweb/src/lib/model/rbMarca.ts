/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información enviada de una marca.
 */
export interface rbMarca 
{
   /**
    * Nombre de la marca
    */
   nombre:string;

   /**
    * URL del logotipo de la marca
    */
   logotipo_url?:string;

   /**
    * ¿Publicado en sitio web?
    */
   publicado:boolean;

   importancia?:number;
}