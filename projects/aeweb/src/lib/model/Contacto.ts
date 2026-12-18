/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_Contacto } from "./s_Contacto";
import { s_ContactoJoin } from "./s_ContactoJoin";

/**
 * Encapsula la información completa de un Contacto.
 */
export interface Contacto extends STM, s_Contacto, s_ContactoJoin
{
}