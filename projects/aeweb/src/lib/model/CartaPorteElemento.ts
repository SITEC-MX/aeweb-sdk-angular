/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { FDW } from "./FDW";
import { s_CartaPorte } from "./s_CartaPorte";
import { s_CartaPorteArchivos } from "./s_CartaPorteArchivos";

/**
 * Encapsula la información completa de la carta porte
 */
export interface CartaPorteElemento extends FDW, s_CartaPorte, s_CartaPorteArchivos
{
}