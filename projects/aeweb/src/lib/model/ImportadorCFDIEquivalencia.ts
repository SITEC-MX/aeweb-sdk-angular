/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_ImportadorCFDIEquivalencia } from "./s_ImportadorCFDIEquivalencia";
import { ImportadorCFDIEquivalenciaJoin } from "./ImportadorCFDIEquivalenciaJoin";

/**
 * Encapsula la información completa de una equivalencia de la herramienta ImportadorCFDI del módulo Contabilidad.
 */
export interface ImportadorCFDIEquivalencia extends STM, s_ImportadorCFDIEquivalencia, ImportadorCFDIEquivalenciaJoin
{
}