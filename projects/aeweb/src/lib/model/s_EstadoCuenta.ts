/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

/**
 * Encapsula la información base de un estado de cuenta (sin id, activo ni bloqueado).
 */
export interface s_EstadoCuenta 
{
   cuentabancaria_id?:number;

   axo?:number;

   mes?:number;

   operaciones_totales?:number;

   operaciones_conciliadas?:number;

   operaciones_ignoradas?:number;

   operaciones_faltantes?:number;
}