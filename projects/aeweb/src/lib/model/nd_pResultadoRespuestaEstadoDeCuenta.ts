/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { EstadoDeCuentaCliente } from "./EstadoDeCuentaCliente";
import { EstadoDeCuentaDocumento } from "./EstadoDeCuentaDocumento";

export interface nd_pResultadoRespuestaEstadoDeCuenta 
{
   cliente:EstadoDeCuentaCliente;

   /**
    * Arreglo con los documentos del estado de cuenta
    */
   documentos:EstadoDeCuentaDocumento[];
}