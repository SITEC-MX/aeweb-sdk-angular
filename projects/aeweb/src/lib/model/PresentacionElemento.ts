/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Presentacion } from "./Presentacion";
import { s_PresentacionJoin } from "./s_PresentacionJoin";
import { CamposAdicionales } from "./CamposAdicionales";

/**
 * Encapsula la información completa de la carta porte
 */
export interface PresentacionElemento extends Presentacion, s_PresentacionJoin, CamposAdicionales
{
}