/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { nd_pUsuarioResultadoRespuestaPerfilPublicoUsuarioTienda } from "./nd_pUsuarioResultadoRespuestaPerfilPublicoUsuarioTienda";
import { nd_pSesionResultadoRespuestaPerfilPublicoUsuarioTienda } from "./nd_pSesionResultadoRespuestaPerfilPublicoUsuarioTienda";

export interface nd_pResultadoRespuestaPerfilPublicoUsuarioTienda 
{
   /**
    * Perfil del usuario en sesión.
    */
   usuario:nd_pUsuarioResultadoRespuestaPerfilPublicoUsuarioTienda;

   /**
    * Información de la sesión actual
    */
   sesion:nd_pSesionResultadoRespuestaPerfilPublicoUsuarioTienda;
}