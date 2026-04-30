/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { STM } from "./STM";
import { s_ImportadorCFDIProveedor } from "./s_ImportadorCFDIProveedor";
import { ImportadorCFDIProveedorJoin } from "./ImportadorCFDIProveedorJoin";

/**
 * Encapsula la información completa de un proveedor de la herramienta ImportadorCFDI del módulo Contabilidad.
 */
export interface ImportadorCFDIProveedor extends STM, s_ImportadorCFDIProveedor, ImportadorCFDIProveedorJoin
{
}