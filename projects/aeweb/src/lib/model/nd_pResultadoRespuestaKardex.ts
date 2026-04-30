/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { NodoKardexPresentacion } from "./NodoKardexPresentacion";
import { NodoKardexDocumento } from "./NodoKardexDocumento";
import { NodoKardex } from "./NodoKardex";

export interface nd_pResultadoRespuestaKardex 
{
   presentaciones?:NodoKardexPresentacion[];

   documentos:NodoKardexDocumento[];

   kardex:NodoKardex[];
}