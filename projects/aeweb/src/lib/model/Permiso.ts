/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información de un permiso de usuario.
 */
export interface Permiso 
{
   /**
    * Nombre del permiso de usuario
    */
   nombre:string;

   /**
    * Valor con los permisos (a nivel de bits) del usuario
    */
   valor:number;
}