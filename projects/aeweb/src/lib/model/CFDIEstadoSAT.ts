/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula el estado de un CFDI en el SAT.
 */
export interface CFDIEstadoSAT 
{
   activo?:boolean;

   cancelable?:boolean;

   requireAceptacion?:boolean;

   cancelando?:boolean;

   cancelacion_expirada?:boolean;

   cancelacion_rechazada?:boolean;
}