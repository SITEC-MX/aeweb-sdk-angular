/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_SolicitudDescarga } from "./s_SolicitudDescarga";
import { SolicitudDescargaJoin } from "./SolicitudDescargaJoin";

/**
 * Encapsula la información del elemento solicitud de descarga
 */
export interface SolicitudDescargaElemento extends FDW, s_SolicitudDescarga, SolicitudDescargaJoin
{
}