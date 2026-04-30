/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { nd_pUsuarioResultadoRespuestaPerfilPublicoUsuario } from "./nd_pUsuarioResultadoRespuestaPerfilPublicoUsuario";
import { Permiso } from "./Permiso";
import { Configuracion } from "./Configuracion";
import { nd_pSesionResultadoRespuestaPerfilPublicoUsuario } from "./nd_pSesionResultadoRespuestaPerfilPublicoUsuario";

export interface nd_pResultadoRespuestaPerfilPublicoUsuario 
{
   /**
    * Perfil del usuario en sesión.
    */
   usuario:nd_pUsuarioResultadoRespuestaPerfilPublicoUsuario;

   /**
    * Arreglo con los permisos del usuario.
    */
   permisos:Permiso[];

   /**
    * Arreglo con los permisos del usuario.
    */
   configuraciones:Configuracion[];

   /**
    * Información de la sesión actual
    */
   sesion?:nd_pSesionResultadoRespuestaPerfilPublicoUsuario;
}