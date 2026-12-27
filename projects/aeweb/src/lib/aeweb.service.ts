/**
 * Sistemas Especializados e Innovación Tecnológica, SA de CV
 * SiTEC AE - Administrador de Empresas Web
 *
 * NOTA: Este archivo fue generado por una herramienta automatizada. Por favor, no lo modifique manualmente.
 */

import { Inject, Injectable, inject, InjectionToken } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";

import { AEWebConfig } from "./model/AEWebConfig";
import { CambiarContrasena } from "./model/CambiarContrasena";
import { CredencialesLogin } from "./model/CredencialesLogin";
import { ProporcionarFotografiaPerfil } from "./model/ProporcionarFotografiaPerfil";
import { ProporcionarTFA } from "./model/ProporcionarTFA";
import { RespuestaAceptarTraspaso } from "./model/RespuestaAceptarTraspaso";
import { RespuestaAlmacenElemento } from "./model/RespuestaAlmacenElemento";
import { RespuestaAlmacenesModulo } from "./model/RespuestaAlmacenesModulo";
import { RespuestaApikeyElemento } from "./model/RespuestaApikeyElemento";
import { RespuestaApikeysModulo } from "./model/RespuestaApikeysModulo";
import { RespuestaAppConfiguracion } from "./model/RespuestaAppConfiguracion";
import { RespuestaAppLogin } from "./model/RespuestaAppLogin";
import { RespuestaBIEmpleadoDocumento } from "./model/RespuestaBIEmpleadoDocumento";
import { RespuestaBIPresentacionEnRiesgo } from "./model/RespuestaBIPresentacionEnRiesgo";
import { RespuestaBIVentaPresentacion } from "./model/RespuestaBIVentaPresentacion";
import { RespuestaBase } from "./model/RespuestaBase";
import { RespuestaCPs } from "./model/RespuestaCPs";
import { RespuestaCambioFotografiaPerfil } from "./model/RespuestaCambioFotografiaPerfil";
import { RespuestaCampoAdicionalElemento } from "./model/RespuestaCampoAdicionalElemento";
import { RespuestaCamposAdicionalesModulo } from "./model/RespuestaCamposAdicionalesModulo";
import { RespuestaCartaPorteElemento } from "./model/RespuestaCartaPorteElemento";
import { RespuestaCartasPorteModulo } from "./model/RespuestaCartasPorteModulo";
import { RespuestaCategoriaElemento } from "./model/RespuestaCategoriaElemento";
import { RespuestaCategoriasModulo } from "./model/RespuestaCategoriasModulo";
import { RespuestaClientesAutorizaciones } from "./model/RespuestaClientesAutorizaciones";
import { RespuestaClientesAutorizacionesActivas } from "./model/RespuestaClientesAutorizacionesActivas";
import { RespuestaCobranzaPorMarca } from "./model/RespuestaCobranzaPorMarca";
import { RespuestaCobrosPorAplicar } from "./model/RespuestaCobrosPorAplicar";
import { RespuestaCobrosPorAplicarContacto } from "./model/RespuestaCobrosPorAplicarContacto";
import { RespuestaComisionDefinicionElemento } from "./model/RespuestaComisionDefinicionElemento";
import { RespuestaComisionDefinicionesModulo } from "./model/RespuestaComisionDefinicionesModulo";
import { RespuestaComisionPeriodoElemento } from "./model/RespuestaComisionPeriodoElemento";
import { RespuestaComisionPeriodosModulo } from "./model/RespuestaComisionPeriodosModulo";
import { RespuestaComprasPorAsociar } from "./model/RespuestaComprasPorAsociar";
import { RespuestaComunicacionesContacto } from "./model/RespuestaComunicacionesContacto";
import { RespuestaConfigAutotransportesCFDIModulo } from "./model/RespuestaConfigAutotransportesCFDIModulo";
import { RespuestaContactoElemento } from "./model/RespuestaContactoElemento";
import { RespuestaContactosModulo } from "./model/RespuestaContactosModulo";
import { RespuestaCostoPresentacion } from "./model/RespuestaCostoPresentacion";
import { RespuestaCrearFacturaGlobal } from "./model/RespuestaCrearFacturaGlobal";
import { RespuestaCuentaBancariaElemento } from "./model/RespuestaCuentaBancariaElemento";
import { RespuestaCuentaElemento } from "./model/RespuestaCuentaElemento";
import { RespuestaCuentasBancariasModulo } from "./model/RespuestaCuentasBancariasModulo";
import { RespuestaCuentasModulo } from "./model/RespuestaCuentasModulo";
import { RespuestaDefinicionExpedienteContactoElemento } from "./model/RespuestaDefinicionExpedienteContactoElemento";
import { RespuestaDefinicionesExpedienteContactoModulo } from "./model/RespuestaDefinicionesExpedienteContactoModulo";
import { RespuestaDescargaMasivaElemento } from "./model/RespuestaDescargaMasivaElemento";
import { RespuestaDescargasMasivasModulo } from "./model/RespuestaDescargasMasivasModulo";
import { RespuestaDescargasMasivasRangoDisponible } from "./model/RespuestaDescargasMasivasRangoDisponible";
import { RespuestaDetallesRutaElemento } from "./model/RespuestaDetallesRutaElemento";
import { RespuestaDireccionesContacto } from "./model/RespuestaDireccionesContacto";
import { RespuestaDocumentoAleatorio } from "./model/RespuestaDocumentoAleatorio";
import { RespuestaDocumentoArchivo } from "./model/RespuestaDocumentoArchivo";
import { RespuestaDocumentoCobro } from "./model/RespuestaDocumentoCobro";
import { RespuestaDocumentoDetallePublico } from "./model/RespuestaDocumentoDetallePublico";
import { RespuestaDocumentoDuplicar } from "./model/RespuestaDocumentoDuplicar";
import { RespuestaDocumentoElemento } from "./model/RespuestaDocumentoElemento";
import { RespuestaDocumentoPublico } from "./model/RespuestaDocumentoPublico";
import { RespuestaDocumentosCobrados } from "./model/RespuestaDocumentosCobrados";
import { RespuestaDocumentosModulo } from "./model/RespuestaDocumentosModulo";
import { RespuestaDocumentosSurtidos } from "./model/RespuestaDocumentosSurtidos";
import { RespuestaEsquemaPrecioElemento } from "./model/RespuestaEsquemaPrecioElemento";
import { RespuestaEsquemasPrecioModulo } from "./model/RespuestaEsquemasPrecioModulo";
import { RespuestaEstadoCFDISAT } from "./model/RespuestaEstadoCFDISAT";
import { RespuestaEstadoCuentaElemento } from "./model/RespuestaEstadoCuentaElemento";
import { RespuestaEstadoDeCuenta } from "./model/RespuestaEstadoDeCuenta";
import { RespuestaEstadosCuentasModulo } from "./model/RespuestaEstadosCuentasModulo";
import { RespuestaExistenciasModulo } from "./model/RespuestaExistenciasModulo";
import { RespuestaExpedientesContacto } from "./model/RespuestaExpedientesContacto";
import { RespuestaExportacionesCFDIModulo } from "./model/RespuestaExportacionesCFDIModulo";
import { RespuestaExtensionDocumentoPorImprimir } from "./model/RespuestaExtensionDocumentoPorImprimir";
import { RespuestaFacturaGlobalElemento } from "./model/RespuestaFacturaGlobalElemento";
import { RespuestaFacturaGlobalVerificacion } from "./model/RespuestaFacturaGlobalVerificacion";
import { RespuestaFacturaRecibidaElemento } from "./model/RespuestaFacturaRecibidaElemento";
import { RespuestaFacturasGlobalesModulo } from "./model/RespuestaFacturasGlobalesModulo";
import { RespuestaFacturasRecibidasModulo } from "./model/RespuestaFacturasRecibidasModulo";
import { RespuestaFolioDocumentoElemento } from "./model/RespuestaFolioDocumentoElemento";
import { RespuestaFoliosDocumentoModulo } from "./model/RespuestaFoliosDocumentoModulo";
import { RespuestaFormatoDocumentoElemento } from "./model/RespuestaFormatoDocumentoElemento";
import { RespuestaFormatosDocumentoModulo } from "./model/RespuestaFormatosDocumentoModulo";
import { RespuestaGrupoPresentacionElemento } from "./model/RespuestaGrupoPresentacionElemento";
import { RespuestaGruposPresentacionesModulo } from "./model/RespuestaGruposPresentacionesModulo";
import { RespuestaHabilitarTFA } from "./model/RespuestaHabilitarTFA";
import { RespuestaHerramientaDocumentosConPresentacion } from "./model/RespuestaHerramientaDocumentosConPresentacion";
import { RespuestaHerramientaListaDePrecios } from "./model/RespuestaHerramientaListaDePrecios";
import { RespuestaHerramientaPrecios } from "./model/RespuestaHerramientaPrecios";
import { RespuestaHistorialesModulo } from "./model/RespuestaHistorialesModulo";
import { RespuestaHreflangElemento } from "./model/RespuestaHreflangElemento";
import { RespuestaHreflangsModulo } from "./model/RespuestaHreflangsModulo";
import { RespuestaIdiomaElemento } from "./model/RespuestaIdiomaElemento";
import { RespuestaIdiomasModulo } from "./model/RespuestaIdiomasModulo";
import { RespuestaImportadorCFDI } from "./model/RespuestaImportadorCFDI";
import { RespuestaImportadorCFDIEquivalenciaElemento } from "./model/RespuestaImportadorCFDIEquivalenciaElemento";
import { RespuestaImportadorCFDIEquivalenciasModulo } from "./model/RespuestaImportadorCFDIEquivalenciasModulo";
import { RespuestaImportadorCFDIProveedorElemento } from "./model/RespuestaImportadorCFDIProveedorElemento";
import { RespuestaImportadorCFDIProveedoresModulo } from "./model/RespuestaImportadorCFDIProveedoresModulo";
import { RespuestaImportadorCFDIValidacion } from "./model/RespuestaImportadorCFDIValidacion";
import { RespuestaInformacionExpedienteContacto } from "./model/RespuestaInformacionExpedienteContacto";
import { RespuestaInventarioProcesoConteoConteosModulo } from "./model/RespuestaInventarioProcesoConteoConteosModulo";
import { RespuestaInventarioProcesoConteoElemento } from "./model/RespuestaInventarioProcesoConteoElemento";
import { RespuestaInventarioProcesoElemento } from "./model/RespuestaInventarioProcesoElemento";
import { RespuestaInventarioProcesosModulo } from "./model/RespuestaInventarioProcesosModulo";
import { RespuestaKardex } from "./model/RespuestaKardex";
import { RespuestaLogin } from "./model/RespuestaLogin";
import { RespuestaMarcaElemento } from "./model/RespuestaMarcaElemento";
import { RespuestaMarcasModulo } from "./model/RespuestaMarcasModulo";
import { RespuestaMonedaElemento } from "./model/RespuestaMonedaElemento";
import { RespuestaMonedasModulo } from "./model/RespuestaMonedasModulo";
import { RespuestaMotivosCancelacionCFDIModulo } from "./model/RespuestaMotivosCancelacionCFDIModulo";
import { RespuestaMovimientosEstadosCuentasModulo } from "./model/RespuestaMovimientosEstadosCuentasModulo";
import { RespuestaObjetosImpuestoCFDIModulo } from "./model/RespuestaObjetosImpuestoCFDIModulo";
import { RespuestaObtenerDocumentoParaSurtir } from "./model/RespuestaObtenerDocumentoParaSurtir";
import { RespuestaOrdenPagoElemento } from "./model/RespuestaOrdenPagoElemento";
import { RespuestaOrdenesPagoModulo } from "./model/RespuestaOrdenesPagoModulo";
import { RespuestaPedidosActivos } from "./model/RespuestaPedidosActivos";
import { RespuestaPerfilPublicoEmpresa } from "./model/RespuestaPerfilPublicoEmpresa";
import { RespuestaPerfilPublicoUsuario } from "./model/RespuestaPerfilPublicoUsuario";
import { RespuestaPerfilPublicoUsuarioTienda } from "./model/RespuestaPerfilPublicoUsuarioTienda";
import { RespuestaPreciosModulo } from "./model/RespuestaPreciosModulo";
import { RespuestaPresentacionDestacadaElemento } from "./model/RespuestaPresentacionDestacadaElemento";
import { RespuestaPresentacionElemento } from "./model/RespuestaPresentacionElemento";
import { RespuestaPresentacionExistencias } from "./model/RespuestaPresentacionExistencias";
import { RespuestaPresentacionesDeGrupoPresentacion } from "./model/RespuestaPresentacionesDeGrupoPresentacion";
import { RespuestaPresentacionesDestacadasModulo } from "./model/RespuestaPresentacionesDestacadasModulo";
import { RespuestaPresentacionesModulo } from "./model/RespuestaPresentacionesModulo";
import { RespuestaProductoElemento } from "./model/RespuestaProductoElemento";
import { RespuestaProductosDeCategoria } from "./model/RespuestaProductosDeCategoria";
import { RespuestaProductosModulo } from "./model/RespuestaProductosModulo";
import { RespuestaRHAsistenciaElemento } from "./model/RespuestaRHAsistenciaElemento";
import { RespuestaRHAsistenciasModulo } from "./model/RespuestaRHAsistenciasModulo";
import { RespuestaRHDetalleAsistenciaElemento } from "./model/RespuestaRHDetalleAsistenciaElemento";
import { RespuestaRHDetallesAsistenciaModulo } from "./model/RespuestaRHDetallesAsistenciaModulo";
import { RespuestaRegimenFiscalCFDIElemento } from "./model/RespuestaRegimenFiscalCFDIElemento";
import { RespuestaRegimenesFiscalesCFDIModulo } from "./model/RespuestaRegimenesFiscalesCFDIModulo";
import { RespuestaRegionElemento } from "./model/RespuestaRegionElemento";
import { RespuestaRegionesContacto } from "./model/RespuestaRegionesContacto";
import { RespuestaRegionesModulo } from "./model/RespuestaRegionesModulo";
import { RespuestaReporteConduccion } from "./model/RespuestaReporteConduccion";
import { RespuestaReporteConduccionElemento } from "./model/RespuestaReporteConduccionElemento";
import { RespuestaReportePorSurtir } from "./model/RespuestaReportePorSurtir";
import { RespuestaReportesConduccionModulo } from "./model/RespuestaReportesConduccionModulo";
import { RespuestaRestriccionVentaElemento } from "./model/RespuestaRestriccionVentaElemento";
import { RespuestaRestriccionesVentaModulo } from "./model/RespuestaRestriccionesVentaModulo";
import { RespuestaResumenComisiones } from "./model/RespuestaResumenComisiones";
import { RespuestaResumenPorRutaAsignadaActiva } from "./model/RespuestaResumenPorRutaAsignadaActiva";
import { RespuestaRutaAsignacionElemento } from "./model/RespuestaRutaAsignacionElemento";
import { RespuestaRutaAsignacionesModulo } from "./model/RespuestaRutaAsignacionesModulo";
import { RespuestaRutaCobroFormaPagoElemento } from "./model/RespuestaRutaCobroFormaPagoElemento";
import { RespuestaRutaCobroFormaPagoModulo } from "./model/RespuestaRutaCobroFormaPagoModulo";
import { RespuestaRutaElemento } from "./model/RespuestaRutaElemento";
import { RespuestaRutaLugarElemento } from "./model/RespuestaRutaLugarElemento";
import { RespuestaRutaLugaresModulo } from "./model/RespuestaRutaLugaresModulo";
import { RespuestaRutasModulo } from "./model/RespuestaRutasModulo";
import { RespuestaSolicitudDescargaElemento } from "./model/RespuestaSolicitudDescargaElemento";
import { RespuestaSolicitudesDescargaModulo } from "./model/RespuestaSolicitudesDescargaModulo";
import { RespuestaTPVAgregarDocumento } from "./model/RespuestaTPVAgregarDocumento";
import { RespuestaTelefonosContacto } from "./model/RespuestaTelefonosContacto";
import { RespuestaTiempoCobranza } from "./model/RespuestaTiempoCobranza";
import { RespuestaTiendaContactoElemento } from "./model/RespuestaTiendaContactoElemento";
import { RespuestaTiendaContactosModulo } from "./model/RespuestaTiendaContactosModulo";
import { RespuestaTiendaDocumentoElemento } from "./model/RespuestaTiendaDocumentoElemento";
import { RespuestaTiendaDocumentosModulo } from "./model/RespuestaTiendaDocumentosModulo";
import { RespuestaTiendaPresentaciones } from "./model/RespuestaTiendaPresentaciones";
import { RespuestaTiendaUsuarioElemento } from "./model/RespuestaTiendaUsuarioElemento";
import { RespuestaTiendaUsuariosModulo } from "./model/RespuestaTiendaUsuariosModulo";
import { RespuestaTipoDocumentoAsignados } from "./model/RespuestaTipoDocumentoAsignados";
import { RespuestaTipoDocumentoElemento } from "./model/RespuestaTipoDocumentoElemento";
import { RespuestaTipoDocumentoRequisitos } from "./model/RespuestaTipoDocumentoRequisitos";
import { RespuestaTipoPermisosSCTCFDIModulo } from "./model/RespuestaTipoPermisosSCTCFDIModulo";
import { RespuestaTiposDocumentoModulo } from "./model/RespuestaTiposDocumentoModulo";
import { RespuestaTranspasosPorAceptar } from "./model/RespuestaTranspasosPorAceptar";
import { RespuestaUnidadesDesplazadas } from "./model/RespuestaUnidadesDesplazadas";
import { RespuestaUsosCFDIModulo } from "./model/RespuestaUsosCFDIModulo";
import { RespuestaUsuarioElemento } from "./model/RespuestaUsuarioElemento";
import { RespuestaUsuariosModulo } from "./model/RespuestaUsuariosModulo";
import { RespuestaUtilidadPorDetalle } from "./model/RespuestaUtilidadPorDetalle";
import { RespuestaVerificarCredenciales } from "./model/RespuestaVerificarCredenciales";
import { RespuestaVinculadorCFDIValidacion } from "./model/RespuestaVinculadorCFDIValidacion";
import { nd_qAlmacenIdFinGrupoIdInicioMarcaIdPresentacionId } from "./model/nd_qAlmacenIdFinGrupoIdInicioMarcaIdPresentacionId";
import { nd_qAlmacenIdFinInicio } from "./model/nd_qAlmacenIdFinInicio";
import { nd_qAlmacenIdFinInicioMarcaIdPresentacionId } from "./model/nd_qAlmacenIdFinInicioMarcaIdPresentacionId";
import { nd_qAlmacenIdMarcaIdPresentacionId } from "./model/nd_qAlmacenIdMarcaIdPresentacionId";
import { nd_qDiasDeHistorial } from "./model/nd_qDiasDeHistorial";
import { nd_qDocumentoFolioDocumentoId } from "./model/nd_qDocumentoFolioDocumentoId";
import { nd_qEsquemaprecioIdGrupopresentacionIdMarcaIdPresentacionId } from "./model/nd_qEsquemaprecioIdGrupopresentacionIdMarcaIdPresentacionId";
import { nd_qFechaFinFechaInicio } from "./model/nd_qFechaFinFechaInicio";
import { nd_qFinInicio } from "./model/nd_qFinInicio";
import { nd_qGrupopresentacionIdMarcaIdPresentacionId } from "./model/nd_qGrupopresentacionIdMarcaIdPresentacionId";
import { nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros } from "./model/nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros";
import { nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistrosTipo } from "./model/nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistrosTipo";
import { nd_uAleatorioEmpresaId } from "./model/nd_uAleatorioEmpresaId";
import { nd_uAleatorioEmpresaIdOpenpayId } from "./model/nd_uAleatorioEmpresaIdOpenpayId";
import { nd_uAlmacenIdEmpresaMarcaId } from "./model/nd_uAlmacenIdEmpresaMarcaId";
import { nd_uClienteIdEmpresa } from "./model/nd_uClienteIdEmpresa";
import { nd_uCpEmpresa } from "./model/nd_uCpEmpresa";
import { nd_uEmpresa } from "./model/nd_uEmpresa";
import { nd_uEmpresaFolio } from "./model/nd_uEmpresaFolio";
import { nd_uEmpresaFolioRfc } from "./model/nd_uEmpresaFolioRfc";
import { nd_uEmpresaId } from "./model/nd_uEmpresaId";
import { nd_uEmpresaIdPresentacionId } from "./model/nd_uEmpresaIdPresentacionId";
import { rbAlmacen } from "./model/rbAlmacen";
import { rbApikey } from "./model/rbApikey";
import { rbAppLogin } from "./model/rbAppLogin";
import { rbCampoAdicional } from "./model/rbCampoAdicional";
import { rbCartaPorte } from "./model/rbCartaPorte";
import { rbCategoria } from "./model/rbCategoria";
import { rbClienteAutorizarLimite } from "./model/rbClienteAutorizarLimite";
import { rbComisionDefinicion } from "./model/rbComisionDefinicion";
import { rbComisionPeriodo } from "./model/rbComisionPeriodo";
import { rbConciliacionEstadoCuenta } from "./model/rbConciliacionEstadoCuenta";
import { rbContacto } from "./model/rbContacto";
import { rbContactoDireccion } from "./model/rbContactoDireccion";
import { rbContactoRegion } from "./model/rbContactoRegion";
import { rbContactoTelefono } from "./model/rbContactoTelefono";
import { rbCuenta } from "./model/rbCuenta";
import { rbCuentaBancaria } from "./model/rbCuentaBancaria";
import { rbDefinicionExpedienteContacto } from "./model/rbDefinicionExpedienteContacto";
import { rbDescargaMasiva } from "./model/rbDescargaMasiva";
import { rbDocumento } from "./model/rbDocumento";
import { rbDocumentoCobro } from "./model/rbDocumentoCobro";
import { rbDocumentoDetalleEntrada } from "./model/rbDocumentoDetalleEntrada";
import { rbDocumentoDuplicar } from "./model/rbDocumentoDuplicar";
import { rbDocumentoVincularFacturaRecibida } from "./model/rbDocumentoVincularFacturaRecibida";
import { rbDocumentosCobrados } from "./model/rbDocumentosCobrados";
import { rbDocumentosSurtidos } from "./model/rbDocumentosSurtidos";
import { rbEsquemaPrecio } from "./model/rbEsquemaPrecio";
import { rbExtensionDocumentoPorImprimir } from "./model/rbExtensionDocumentoPorImprimir";
import { rbFacturaGlobal } from "./model/rbFacturaGlobal";
import { rbFacturaGlobalTimbrar } from "./model/rbFacturaGlobalTimbrar";
import { rbFacturaRecibida } from "./model/rbFacturaRecibida";
import { rbFacturaRecibidaImportar } from "./model/rbFacturaRecibidaImportar";
import { rbFacturaRecibidaPDF } from "./model/rbFacturaRecibidaPDF";
import { rbFolioDocumento } from "./model/rbFolioDocumento";
import { rbFormatoDocumento } from "./model/rbFormatoDocumento";
import { rbGrupoPresentacion } from "./model/rbGrupoPresentacion";
import { rbHerramientaDocumentosConPresentacion } from "./model/rbHerramientaDocumentosConPresentacion";
import { rbHreflang } from "./model/rbHreflang";
import { rbIdioma } from "./model/rbIdioma";
import { rbIgnorarEstadoCuenta } from "./model/rbIgnorarEstadoCuenta";
import { rbImportadorCFDIEquivalencia } from "./model/rbImportadorCFDIEquivalencia";
import { rbImportadorCFDIProveedor } from "./model/rbImportadorCFDIProveedor";
import { rbIndicarCantidadSurtida } from "./model/rbIndicarCantidadSurtida";
import { rbInventarioProceso } from "./model/rbInventarioProceso";
import { rbInventarioProcesoConteo } from "./model/rbInventarioProcesoConteo";
import { rbMarca } from "./model/rbMarca";
import { rbMoneda } from "./model/rbMoneda";
import { rbOrdenPago } from "./model/rbOrdenPago";
import { rbPedidoTPV } from "./model/rbPedidoTPV";
import { rbPresentacion } from "./model/rbPresentacion";
import { rbPresentacionDestacada } from "./model/rbPresentacionDestacada";
import { rbProducto } from "./model/rbProducto";
import { rbQuery } from "./model/rbQuery";
import { rbRHDetalleAsistencia } from "./model/rbRHDetalleAsistencia";
import { rbRegion } from "./model/rbRegion";
import { rbRestriccionVenta } from "./model/rbRestriccionVenta";
import { rbRuta } from "./model/rbRuta";
import { rbRutaAsignacion } from "./model/rbRutaAsignacion";
import { rbRutaAsignacionExistente } from "./model/rbRutaAsignacionExistente";
import { rbRutaCobroFormaPago } from "./model/rbRutaCobroFormaPago";
import { rbRutaLugar } from "./model/rbRutaLugar";
import { rbSolicitudDescarga } from "./model/rbSolicitudDescarga";
import { rbTiempoCobranza } from "./model/rbTiempoCobranza";
import { rbTiendaContacto } from "./model/rbTiendaContacto";
import { rbTiendaDocumento } from "./model/rbTiendaDocumento";
import { rbTiendaPresentacion } from "./model/rbTiendaPresentacion";
import { rbTiendaUsuario } from "./model/rbTiendaUsuario";
import { rbTipoDocumento } from "./model/rbTipoDocumento";
import { rbUnidadesDesplazadas } from "./model/rbUnidadesDesplazadas";
import { rbUsuario } from "./model/rbUsuario";

export const AEWEB_CONFIG = new InjectionToken<AEWebConfig>("AEWEB_CONFIG");

export const AEWebEstado = 
{
    OK: 1,                                          // Éxito al llamar la consulta
    NO_INICIALIZADO: 0,
    LLAMADA_NO_VALIDA: -1,                          // Error 404. La llamada solicitada no es válida.
    ERROR_BDD: -2,                                  // Error al conectar con el servidor de base de datos.
    TOKEN_NO_VALIDO: -3,                            // El token proporcionado no es válido
    SIN_SESION: -4,                                 // La sesión no está iniciada
    INCONSISTENCIA_INTERNA: -5,                     // Algo extraño pasó... Se recibió una respuesta no esperada en el funcionamiento interno de la llamada [Ver parámetro: debug]

    TOKEN_BLOQUEADO: -100,                          // El token está bloqueado

    PARAMETROS_INCORRECTOS: 2,                      // La llamada esperaba parámetros no recibidos [ver parámetro: parametro]
    SIN_PRIVILEGIOS: 3,                             // El usuario no cuenta con los privilegios necesarios para realizar la llamada

    EN_MANTENIMIENTO: 900                           // La llamada no puede ser procesada porque el sistema se encuentra en mantenimiento
} as const;

@Injectable({ providedIn: 'root' })
export class AEWebService 
{
    private _token_tipo?: string;
    private _token?: string;
    private _empresa: string;

    private api_url;
    private http = inject(HttpClient);

    constructor(@Inject(AEWEB_CONFIG) config: AEWebConfig)
    {
        this._empresa = config.empresa;

        this.api_url = config.api_url ?? "https://api.aeweb.app";
    }

    set token_tipo(token_tipo: string)
    {
        this._token_tipo = token_tipo;
    }

    set token(token: string)
    {
        this._token = token;
    }

    private ObtenerURLEndPoint(url: string, variables: any, querystrings?: any):string
    {
        const elementos = [this.api_url];

        // Procesamos la URL
        const url_elementos = url.split("/");
        url_elementos.forEach(elemento => // Para cada elemento de la URL
        {
            if (elemento.indexOf("{") == 0) // Si es una variable
            {
                const variable_nombre = elemento.slice(1, -1);

                if (variable_nombre in variables) // Si se proporciona la variable requerida
                {
                    elementos.push(variables[variable_nombre]);
                }
                else // Si no se proporciona la variable requerida
                {
                    throw new Error(`No se proporcionó la variable '${variable_nombre}'.`);
                }
            }
            else // Si no es una variable
            {
                elementos.push(elemento);
            }
        });

        // Procesamos el QueryString
        const qs: Record<string, string> = {};
        for (const key in querystrings)
        {
            qs[key] = String(querystrings[key]);
        }
        let queryString = new URLSearchParams(qs).toString();

        if (queryString.length > 0) // Si hay QueryString
        {
            queryString = `?${queryString}`;
        }
    
        const endpoint_url = elementos.join("/");

        return `${endpoint_url}${queryString}`;
    }

    public API_CALL<T>(metodo: string, url: string, variables?:any, querystrings?:any, body?:any): Observable<T>
    {
        if (!variables)
        {
            variables = {};
        }

        if (!("empresa" in variables)) // Si las variables no tienen la propiedad empresa
        {
            variables.empresa = this._empresa;
        }

        const endpoint_url = this.ObtenerURLEndPoint(url, variables, querystrings);

        let headers = new HttpHeaders();
        if(this._token)
        {
            if(this._token_tipo)
            {
                const basic_str = btoa(`${this._token_tipo}:${this._token}`);
                headers = headers.append("Authorization", `Basic ${basic_str}`);
            }
            else
            {
                headers = headers.append("Authorization", `Bearer ${this._token}`);
            } 
        }

        const options = {body, headers};

        return this.http.request<T>(metodo, endpoint_url, options);
    }

    private ObtenerFirmaDeVariables(variables?: any):string
    {
        if (!variables)
        {
            variables = {};
        }

        if (!("empresa" in variables)) // Si las variables no tienen la propiedad empresa
        {
            variables.empresa = this._empresa;
        }


        if (!variables) // Si no hay variables
        {
            variables = {};
        }

        const variables_proporcionadas: string[] = [];

        Object.keys(variables).forEach((key) => variables_proporcionadas.push(key));
        variables_proporcionadas.sort();

        return variables_proporcionadas.join("-");
    }

    public GET_Perfil(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaPerfilPublicoEmpresa>{ const url = "{empresa}/perfil"; return this.API_CALL<RespuestaPerfilPublicoEmpresa>("GET", url, variables, querystrings); }
    public GET_EmpresaRegiones(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRegionesModulo|RespuestaRegionElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/empresa/regiones"; break; case "empresa-id": url = "{empresa}/empresa/regiones/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_EmpresaRegiones'");}  return this.API_CALL<RespuestaRegionesModulo|RespuestaRegionElemento>("GET", url, variables, querystrings); }
    public POST_EmpresaRegiones(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbRegion|null):Observable<RespuestaRegionElemento>{ const url = "{empresa}/empresa/regiones"; return this.API_CALL<RespuestaRegionElemento>("POST", url, variables, querystrings, body); }
    public PATCH_EmpresaRegiones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbRegion|null):Observable<RespuestaRegionElemento>{ const url = "{empresa}/empresa/regiones/{id}"; return this.API_CALL<RespuestaRegionElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_EmpresaRegiones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/empresa/regiones/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_EmpresaAlmacenes(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaAlmacenesModulo|RespuestaAlmacenElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/empresa/almacenes"; break; case "empresa-id": url = "{empresa}/empresa/almacenes/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_EmpresaAlmacenes'");}  return this.API_CALL<RespuestaAlmacenesModulo|RespuestaAlmacenElemento>("GET", url, variables, querystrings); }
    public POST_EmpresaAlmacenes(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbAlmacen|null):Observable<RespuestaAlmacenElemento>{ const url = "{empresa}/empresa/almacenes"; return this.API_CALL<RespuestaAlmacenElemento>("POST", url, variables, querystrings, body); }
    public PATCH_EmpresaAlmacenes(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbAlmacen|null):Observable<RespuestaAlmacenElemento>{ const url = "{empresa}/empresa/almacenes/{id}"; return this.API_CALL<RespuestaAlmacenElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_EmpresaAlmacenes(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/empresa/almacenes/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_EmpresaReportesconduccion(variables?:nd_uEmpresa|nd_uEmpresaId|nd_uAleatorioEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaReportesConduccionModulo|RespuestaReporteConduccionElemento|RespuestaReporteConduccion>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/empresa/reportesconduccion"; break; case "empresa-id": url = "{empresa}/empresa/reportesconduccion/{id}"; break; case "aleatorio-empresa-id": url = "{empresa}/empresa/reportesconduccion/{id}/{aleatorio}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_EmpresaReportesconduccion'");}  return this.API_CALL<RespuestaReportesConduccionModulo|RespuestaReporteConduccionElemento|RespuestaReporteConduccion>("GET", url, variables, querystrings); }
    public POST_EmpresaReportesconduccionQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaReportesConduccionModulo>{ const url = "{empresa}/empresa/reportesconduccion/query"; return this.API_CALL<RespuestaReportesConduccionModulo>("POST", url, variables, querystrings, body); }
    public GET_ComisionResumen(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaResumenComisiones>{ const url = "{empresa}/comision/resumen"; return this.API_CALL<RespuestaResumenComisiones>("GET", url, variables, querystrings); }
    public GET_ComisionDefiniciones(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaComisionDefinicionesModulo|RespuestaComisionDefinicionElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/comision/definiciones"; break; case "empresa-id": url = "{empresa}/comision/definiciones/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ComisionDefiniciones'");}  return this.API_CALL<RespuestaComisionDefinicionesModulo|RespuestaComisionDefinicionElemento>("GET", url, variables, querystrings); }
    public POST_ComisionDefiniciones(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbComisionDefinicion|null):Observable<RespuestaComisionDefinicionElemento>{ const url = "{empresa}/comision/definiciones"; return this.API_CALL<RespuestaComisionDefinicionElemento>("POST", url, variables, querystrings, body); }
    public PATCH_ComisionDefiniciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbComisionDefinicion|null):Observable<RespuestaComisionDefinicionElemento>{ const url = "{empresa}/comision/definiciones/{id}"; return this.API_CALL<RespuestaComisionDefinicionElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_ComisionDefiniciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/comision/definiciones/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ComisionPeriodos(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaComisionPeriodosModulo|RespuestaComisionPeriodoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/comision/periodos"; break; case "empresa-id": url = "{empresa}/comision/periodos/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ComisionPeriodos'");}  return this.API_CALL<RespuestaComisionPeriodosModulo|RespuestaComisionPeriodoElemento>("GET", url, variables, querystrings); }
    public POST_ComisionPeriodos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbComisionPeriodo|null):Observable<RespuestaComisionDefinicionElemento>{ const url = "{empresa}/comision/periodos"; return this.API_CALL<RespuestaComisionDefinicionElemento>("POST", url, variables, querystrings, body); }
    public PATCH_ComisionPeriodos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbComisionPeriodo|null):Observable<RespuestaComisionPeriodoElemento>{ const url = "{empresa}/comision/periodos/{id}"; return this.API_CALL<RespuestaComisionPeriodoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_ComisionPeriodos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/comision/periodos/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_CatalogoIdiomas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaIdiomasModulo|RespuestaIdiomaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/catalogo/idiomas"; break; case "empresa-id": url = "{empresa}/catalogo/idiomas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_CatalogoIdiomas'");}  return this.API_CALL<RespuestaIdiomasModulo|RespuestaIdiomaElemento>("GET", url, variables, querystrings); }
    public POST_CatalogoIdiomas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbIdioma|null):Observable<RespuestaIdiomaElemento>{ const url = "{empresa}/catalogo/idiomas"; return this.API_CALL<RespuestaIdiomaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_CatalogoIdiomas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbIdioma|null):Observable<RespuestaIdiomaElemento>{ const url = "{empresa}/catalogo/idiomas/{id}"; return this.API_CALL<RespuestaIdiomaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_CatalogoIdiomas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/catalogo/idiomas/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_TiendaHreflangs(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaHreflangsModulo|RespuestaHreflangElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/tienda/hreflangs"; break; case "empresa-id": url = "{empresa}/tienda/hreflangs/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_TiendaHreflangs'");}  return this.API_CALL<RespuestaHreflangsModulo|RespuestaHreflangElemento>("GET", url, variables, querystrings); }
    public POST_TiendaHreflangs(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbHreflang|null):Observable<RespuestaHreflangElemento>{ const url = "{empresa}/tienda/hreflangs"; return this.API_CALL<RespuestaHreflangElemento>("POST", url, variables, querystrings, body); }
    public PATCH_TiendaHreflangs(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbHreflang|null):Observable<RespuestaHreflangElemento>{ const url = "{empresa}/tienda/hreflangs/{id}"; return this.API_CALL<RespuestaHreflangElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_TiendaHreflangs(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/tienda/hreflangs/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_TiendaHreflangsQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaHreflangsModulo>{ const url = "{empresa}/tienda/hreflangs/query"; return this.API_CALL<RespuestaHreflangsModulo>("POST", url, variables, querystrings, body); }
    public GET_TiendaContactos(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaTiendaContactosModulo|RespuestaTiendaContactoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/tienda/contactos"; break; case "empresa-id": url = "{empresa}/tienda/contactos/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_TiendaContactos'");}  return this.API_CALL<RespuestaTiendaContactosModulo|RespuestaTiendaContactoElemento>("GET", url, variables, querystrings); }
    public POST_TiendaContactos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbTiendaContacto|null):Observable<RespuestaTiendaContactoElemento>{ const url = "{empresa}/tienda/contactos"; return this.API_CALL<RespuestaTiendaContactoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_TiendaContactos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbTiendaContacto|null):Observable<RespuestaTiendaContactoElemento>{ const url = "{empresa}/tienda/contactos/{id}"; return this.API_CALL<RespuestaTiendaContactoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_TiendaContactos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/tienda/contactos/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_TiendaUsuarios(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaTiendaUsuariosModulo|RespuestaTiendaUsuarioElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/tienda/usuarios"; break; case "empresa-id": url = "{empresa}/tienda/usuarios/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_TiendaUsuarios'");}  return this.API_CALL<RespuestaTiendaUsuariosModulo|RespuestaTiendaUsuarioElemento>("GET", url, variables, querystrings); }
    public POST_TiendaUsuarios(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbTiendaUsuario|null):Observable<RespuestaTiendaUsuarioElemento>{ const url = "{empresa}/tienda/usuarios"; return this.API_CALL<RespuestaTiendaUsuarioElemento>("POST", url, variables, querystrings, body); }
    public PATCH_TiendaUsuarios(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbTiendaUsuario|null):Observable<RespuestaTiendaUsuarioElemento>{ const url = "{empresa}/tienda/usuarios/{id}"; return this.API_CALL<RespuestaTiendaUsuarioElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_TiendaUsuarios(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/tienda/usuarios/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_TiendaDocumentos(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaTiendaDocumentosModulo|RespuestaTiendaDocumentoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/tienda/documentos"; break; case "empresa-id": url = "{empresa}/tienda/documentos/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_TiendaDocumentos'");}  return this.API_CALL<RespuestaTiendaDocumentosModulo|RespuestaTiendaDocumentoElemento>("GET", url, variables, querystrings); }
    public POST_TiendaDocumentos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbTiendaDocumento|null):Observable<RespuestaTiendaDocumentoElemento>{ const url = "{empresa}/tienda/documentos"; return this.API_CALL<RespuestaTiendaDocumentoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_TiendaDocumentos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbTiendaDocumento|null):Observable<RespuestaTiendaDocumentoElemento>{ const url = "{empresa}/tienda/documentos/{id}"; return this.API_CALL<RespuestaTiendaDocumentoElemento>("PATCH", url, variables, querystrings, body); }
    public POST_TiendaSesionLogin(variables?:nd_uEmpresa|null, querystrings?:null, body?:CredencialesLogin|null):Observable<RespuestaLogin>{ const url = "{empresa}/tienda/sesion/login"; return this.API_CALL<RespuestaLogin>("POST", url, variables, querystrings, body); }
    public POST_TiendaSesionLogout(variables?:nd_uEmpresa|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/tienda/sesion/logout"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_TiendaPerfil(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaPerfilPublicoUsuarioTienda>{ const url = "{empresa}/tienda/perfil"; return this.API_CALL<RespuestaPerfilPublicoUsuarioTienda>("GET", url, variables, querystrings); }
    public POST_TiendaPresentaciones(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbTiendaPresentacion|null):Observable<RespuestaTiendaPresentaciones>{ const url = "{empresa}/tienda/presentaciones"; return this.API_CALL<RespuestaTiendaPresentaciones>("POST", url, variables, querystrings, body); }
    public GET_SesionPerfil(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaPerfilPublicoUsuario>{ const url = "{empresa}/sesion/perfil"; return this.API_CALL<RespuestaPerfilPublicoUsuario>("GET", url, variables, querystrings); }
    public POST_SesionVerificarcredenciales(variables?:nd_uEmpresa|null, querystrings?:null, body?:CredencialesLogin|null):Observable<RespuestaVerificarCredenciales>{ const url = "{empresa}/sesion/verificar-credenciales"; return this.API_CALL<RespuestaVerificarCredenciales>("POST", url, variables, querystrings, body); }
    public POST_SesionLogin(variables?:nd_uEmpresa|null, querystrings?:null, body?:CredencialesLogin|null):Observable<RespuestaLogin>{ const url = "{empresa}/sesion/login"; return this.API_CALL<RespuestaLogin>("POST", url, variables, querystrings, body); }
    public POST_SesionLogout(variables?:nd_uEmpresa|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/sesion/logout"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_SesionTfagenerar(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaHabilitarTFA>{ const url = "{empresa}/sesion/tfa-generar"; return this.API_CALL<RespuestaHabilitarTFA>("GET", url, variables, querystrings); }
    public POST_SesionTfahabilitar(variables?:nd_uEmpresa|null, querystrings?:null, body?:ProporcionarTFA|null):Observable<RespuestaBase>{ const url = "{empresa}/sesion/tfa-habilitar"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public POST_SesionDesbloquear(variables?:nd_uEmpresa|null, querystrings?:null, body?:ProporcionarTFA|null):Observable<RespuestaBase>{ const url = "{empresa}/sesion/desbloquear"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public POST_SesionCambiarcontrasena(variables?:nd_uEmpresa|null, querystrings?:null, body?:CambiarContrasena|null):Observable<RespuestaBase>{ const url = "{empresa}/sesion/cambiar-contrasena"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public PATCH_PerfilFotografia(variables?:nd_uEmpresa|null, querystrings?:null, body?:ProporcionarFotografiaPerfil|null):Observable<RespuestaCambioFotografiaPerfil>{ const url = "{empresa}/perfil/fotografia"; return this.API_CALL<RespuestaCambioFotografiaPerfil>("PATCH", url, variables, querystrings, body); }
    public GET_PerfilHistorial(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaHistorialesModulo>{ const url = "{empresa}/perfil/historial"; return this.API_CALL<RespuestaHistorialesModulo>("GET", url, variables, querystrings); }
    public GET_CfdiUsocfdis(variables?:nd_uEmpresa|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaUsosCFDIModulo>{ const url = "{empresa}/cfdi/usocfdis"; return this.API_CALL<RespuestaUsosCFDIModulo>("GET", url, variables, querystrings); }
    public GET_CfdiRegimenesfiscales(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRegimenesFiscalesCFDIModulo|RespuestaRegimenFiscalCFDIElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/cfdi/regimenesfiscales"; break; case "empresa-id": url = "{empresa}/cfdi/regimenesfiscales/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_CfdiRegimenesfiscales'");}  return this.API_CALL<RespuestaRegimenesFiscalesCFDIModulo|RespuestaRegimenFiscalCFDIElemento>("GET", url, variables, querystrings); }
    public GET_CfdiExportaciones(variables?:nd_uEmpresa|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaExportacionesCFDIModulo>{ const url = "{empresa}/cfdi/exportaciones"; return this.API_CALL<RespuestaExportacionesCFDIModulo>("GET", url, variables, querystrings); }
    public GET_CfdiObjetoimpuestos(variables?:nd_uEmpresa|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaObjetosImpuestoCFDIModulo>{ const url = "{empresa}/cfdi/objetoimpuestos"; return this.API_CALL<RespuestaObjetosImpuestoCFDIModulo>("GET", url, variables, querystrings); }
    public GET_CfdiMotivoscancelacion(variables?:nd_uEmpresa|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaMotivosCancelacionCFDIModulo>{ const url = "{empresa}/cfdi/motivoscancelacion"; return this.API_CALL<RespuestaMotivosCancelacionCFDIModulo>("GET", url, variables, querystrings); }
    public GET_CfdiConfigautotransportes(variables?:nd_uEmpresa|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaConfigAutotransportesCFDIModulo>{ const url = "{empresa}/cfdi/configautotransportes"; return this.API_CALL<RespuestaConfigAutotransportesCFDIModulo>("GET", url, variables, querystrings); }
    public GET_CfdiTipopermisossct(variables?:nd_uEmpresa|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaTipoPermisosSCTCFDIModulo>{ const url = "{empresa}/cfdi/tipopermisossct"; return this.API_CALL<RespuestaTipoPermisosSCTCFDIModulo>("GET", url, variables, querystrings); }
    public GET_ContabilidadCuentas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaCuentasModulo|RespuestaCuentaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/cuentas"; break; case "empresa-id": url = "{empresa}/contabilidad/cuentas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadCuentas'");}  return this.API_CALL<RespuestaCuentasModulo|RespuestaCuentaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadCuentas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbCuenta|null):Observable<RespuestaCuentaElemento>{ const url = "{empresa}/contabilidad/cuentas"; return this.API_CALL<RespuestaCuentaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_ContabilidadCuentas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbCuenta|null):Observable<RespuestaCuentaElemento>{ const url = "{empresa}/contabilidad/cuentas/{id}"; return this.API_CALL<RespuestaCuentaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_ContabilidadCuentas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/cuentas/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ContabilidadFacturasglobales(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaFacturasGlobalesModulo|RespuestaFacturaGlobalElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/facturasglobales"; break; case "empresa-id": url = "{empresa}/contabilidad/facturasglobales/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadFacturasglobales'");}  return this.API_CALL<RespuestaFacturasGlobalesModulo|RespuestaFacturaGlobalElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadFacturasglobales(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbFacturaGlobal|null):Observable<RespuestaCrearFacturaGlobal>{ const url = "{empresa}/contabilidad/facturasglobales"; return this.API_CALL<RespuestaCrearFacturaGlobal>("POST", url, variables, querystrings, body); }
    public DELETE_ContabilidadFacturasglobales(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/facturasglobales/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_ContabilidadFacturasglobalesVerificar(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbFacturaGlobal|null):Observable<RespuestaFacturaGlobalVerificacion>{ const url = "{empresa}/contabilidad/facturasglobales/verificar"; return this.API_CALL<RespuestaFacturaGlobalVerificacion>("POST", url, variables, querystrings, body); }
    public PATCH_ContabilidadFacturasglobalesTimbrar(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbFacturaGlobalTimbrar|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/facturasglobales/{id}/timbrar"; return this.API_CALL<RespuestaBase>("PATCH", url, variables, querystrings, body); }
    public DELETE_ContabilidadFacturasglobalesTimbrar(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/facturasglobales/{id}/timbrar"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ContabilidadDescargasmasivasNotificar(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/descargasmasivas/{id}/notificar"; return this.API_CALL<RespuestaBase>("GET", url, variables, querystrings); }
    public GET_ContabilidadDescargasmasivas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaDescargasMasivasModulo|RespuestaDescargaMasivaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/descargasmasivas"; break; case "empresa-id": url = "{empresa}/contabilidad/descargasmasivas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadDescargasmasivas'");}  return this.API_CALL<RespuestaDescargasMasivasModulo|RespuestaDescargaMasivaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadDescargasmasivas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbDescargaMasiva|null):Observable<RespuestaDescargaMasivaElemento>{ const url = "{empresa}/contabilidad/descargasmasivas"; return this.API_CALL<RespuestaDescargaMasivaElemento>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadDescargasmasivasRangodisponible(variables?:nd_uEmpresa|null, querystrings?:nd_qFechaFinFechaInicio|null):Observable<RespuestaDescargasMasivasRangoDisponible>{ const url = "{empresa}/contabilidad/descargasmasivas/rangodisponible"; return this.API_CALL<RespuestaDescargasMasivasRangoDisponible>("GET", url, variables, querystrings); }
    public POST_ContabilidadPrecioQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaPreciosModulo>{ const url = "{empresa}/contabilidad/precio/query"; return this.API_CALL<RespuestaPreciosModulo>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadFacturasrecibidas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaFacturasRecibidasModulo|RespuestaFacturaRecibidaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/facturasrecibidas"; break; case "empresa-id": url = "{empresa}/contabilidad/facturasrecibidas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadFacturasrecibidas'");}  return this.API_CALL<RespuestaFacturasRecibidasModulo|RespuestaFacturaRecibidaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadFacturasrecibidas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbFacturaRecibida|null):Observable<RespuestaFacturaRecibidaElemento>{ const url = "{empresa}/contabilidad/facturasrecibidas"; return this.API_CALL<RespuestaFacturaRecibidaElemento>("POST", url, variables, querystrings, body); }
    public DELETE_ContabilidadFacturasrecibidas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/facturasrecibidas/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_ContabilidadFacturasrecibidasPdf(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbFacturaRecibidaPDF|null):Observable<RespuestaFacturaRecibidaElemento>{ const url = "{empresa}/contabilidad/facturasrecibidas/{id}/pdf"; return this.API_CALL<RespuestaFacturaRecibidaElemento>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadFacturasrecibidasImportar(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaImportadorCFDIValidacion>{ const url = "{empresa}/contabilidad/facturasrecibidas/{id}/importar"; return this.API_CALL<RespuestaImportadorCFDIValidacion>("GET", url, variables, querystrings); }
    public POST_ContabilidadFacturasrecibidasImportar(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbFacturaRecibidaImportar|null):Observable<RespuestaImportadorCFDI>{ const url = "{empresa}/contabilidad/facturasrecibidas/{id}/importar"; return this.API_CALL<RespuestaImportadorCFDI>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadFacturasrecibidasVincular(variables?:nd_uEmpresaId|null, querystrings?:nd_qDocumentoFolioDocumentoId|null):Observable<RespuestaVinculadorCFDIValidacion>{ const url = "{empresa}/contabilidad/facturasrecibidas/{id}/vincular"; return this.API_CALL<RespuestaVinculadorCFDIValidacion>("GET", url, variables, querystrings); }
    public POST_ContabilidadFacturasrecibidasVincular(variables?:nd_uEmpresaId|null, querystrings?:nd_qDocumentoFolioDocumentoId|null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/facturasrecibidas/{id}/vincular"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadSolicitudesdescarga(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaSolicitudesDescargaModulo|RespuestaSolicitudDescargaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/solicitudesdescarga"; break; case "empresa-id": url = "{empresa}/contabilidad/solicitudesdescarga/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadSolicitudesdescarga'");}  return this.API_CALL<RespuestaSolicitudesDescargaModulo|RespuestaSolicitudDescargaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadSolicitudesdescarga(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbSolicitudDescarga|null):Observable<RespuestaSolicitudDescargaElemento>{ const url = "{empresa}/contabilidad/solicitudesdescarga"; return this.API_CALL<RespuestaSolicitudDescargaElemento>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadKardex(variables?:nd_uEmpresa|null, querystrings?:nd_qAlmacenIdFinGrupoIdInicioMarcaIdPresentacionId|null):Observable<RespuestaKardex>{ const url = "{empresa}/contabilidad/kardex"; return this.API_CALL<RespuestaKardex>("GET", url, variables, querystrings); }
    public GET_ContabilidadImportadorcfdiProveedores(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaImportadorCFDIProveedoresModulo|RespuestaImportadorCFDIProveedorElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/importadorcfdi/proveedores"; break; case "empresa-id": url = "{empresa}/contabilidad/importadorcfdi/proveedores/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadImportadorcfdiProveedores'");}  return this.API_CALL<RespuestaImportadorCFDIProveedoresModulo|RespuestaImportadorCFDIProveedorElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadImportadorcfdiProveedores(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbImportadorCFDIProveedor|null):Observable<RespuestaImportadorCFDIProveedorElemento>{ const url = "{empresa}/contabilidad/importadorcfdi/proveedores"; return this.API_CALL<RespuestaImportadorCFDIProveedorElemento>("POST", url, variables, querystrings, body); }
    public PATCH_ContabilidadImportadorcfdiProveedores(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbImportadorCFDIProveedor|null):Observable<RespuestaImportadorCFDIProveedorElemento>{ const url = "{empresa}/contabilidad/importadorcfdi/proveedores/{id}"; return this.API_CALL<RespuestaImportadorCFDIProveedorElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_ContabilidadImportadorcfdiProveedores(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/importadorcfdi/proveedores/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ContabilidadImportadorcfdiEquivalencias(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaImportadorCFDIEquivalenciasModulo|RespuestaImportadorCFDIEquivalenciaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/importadorcfdi/equivalencias"; break; case "empresa-id": url = "{empresa}/contabilidad/importadorcfdi/equivalencias/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadImportadorcfdiEquivalencias'");}  return this.API_CALL<RespuestaImportadorCFDIEquivalenciasModulo|RespuestaImportadorCFDIEquivalenciaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadImportadorcfdiEquivalencias(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbImportadorCFDIEquivalencia|null):Observable<RespuestaImportadorCFDIEquivalenciaElemento>{ const url = "{empresa}/contabilidad/importadorcfdi/equivalencias"; return this.API_CALL<RespuestaImportadorCFDIEquivalenciaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_ContabilidadImportadorcfdiEquivalencias(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbImportadorCFDIEquivalencia|null):Observable<RespuestaImportadorCFDIEquivalenciaElemento>{ const url = "{empresa}/contabilidad/importadorcfdi/equivalencias/{id}"; return this.API_CALL<RespuestaImportadorCFDIEquivalenciaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_ContabilidadImportadorcfdiEquivalencias(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/importadorcfdi/equivalencias/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_ContabilidadDocumentoscobrados(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbDocumentosCobrados|null):Observable<RespuestaDocumentosCobrados>{ const url = "{empresa}/contabilidad/documentoscobrados"; return this.API_CALL<RespuestaDocumentosCobrados>("POST", url, variables, querystrings, body); }
    public GET_MovimientoOrdenespago(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaOrdenesPagoModulo|RespuestaOrdenPagoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/movimiento/ordenespago"; break; case "empresa-id": url = "{empresa}/movimiento/ordenespago/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_MovimientoOrdenespago'");}  return this.API_CALL<RespuestaOrdenesPagoModulo|RespuestaOrdenPagoElemento>("GET", url, variables, querystrings); }
    public POST_MovimientoOrdenespago(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbOrdenPago|null):Observable<RespuestaOrdenPagoElemento>{ const url = "{empresa}/movimiento/ordenespago"; return this.API_CALL<RespuestaOrdenPagoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_MovimientoOrdenespago(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbOrdenPago|null):Observable<RespuestaOrdenPagoElemento>{ const url = "{empresa}/movimiento/ordenespago/{id}"; return this.API_CALL<RespuestaOrdenPagoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_MovimientoOrdenespago(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/movimiento/ordenespago/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ContabilidadCuentasbancarias(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaCuentasBancariasModulo|RespuestaCuentaBancariaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/cuentasbancarias"; break; case "empresa-id": url = "{empresa}/contabilidad/cuentasbancarias/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadCuentasbancarias'");}  return this.API_CALL<RespuestaCuentasBancariasModulo|RespuestaCuentaBancariaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadCuentasbancarias(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbCuentaBancaria|null):Observable<RespuestaCuentaBancariaElemento>{ const url = "{empresa}/contabilidad/cuentasbancarias"; return this.API_CALL<RespuestaCuentaBancariaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_ContabilidadCuentasbancarias(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbCuentaBancaria|null):Observable<RespuestaCuentaBancariaElemento>{ const url = "{empresa}/contabilidad/cuentasbancarias/{id}"; return this.API_CALL<RespuestaCuentaBancariaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_ContabilidadCuentasbancarias(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/cuentasbancarias/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ContabilidadEstadoscuentas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaEstadosCuentasModulo|RespuestaEstadoCuentaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/estadoscuentas"; break; case "empresa-id": url = "{empresa}/contabilidad/estadoscuentas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadEstadoscuentas'");}  return this.API_CALL<RespuestaEstadosCuentasModulo|RespuestaEstadoCuentaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadEstadoscuentas(variables?:nd_uEmpresa|null, querystrings?:null, body?:null|null):Observable<RespuestaEstadoCuentaElemento>{ const url = "{empresa}/contabilidad/estadoscuentas"; return this.API_CALL<RespuestaEstadoCuentaElemento>("POST", url, variables, querystrings, body); }
    public DELETE_ContabilidadEstadoscuentas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/estadoscuentas/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_ContabilidadEstadoscuentasConciliar(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbConciliacionEstadoCuenta|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/estadoscuentas/conciliar"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public POST_ContabilidadEstadoscuentasIgnorar(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbIgnorarEstadoCuenta|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/estadoscuentas/ignorar"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadEstadoscuentasMovimientos(variables?:nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaMovimientosEstadosCuentasModulo>{ const url = "{empresa}/contabilidad/estadoscuentas/{id}/movimientos"; return this.API_CALL<RespuestaMovimientosEstadosCuentasModulo>("GET", url, variables, querystrings); }
    public POST_ContabilidadEstadoscuentasConciliarautomaticamente(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/estadoscuentas/{id}/conciliar-automaticamente"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_ContabilidadEsquemasprecio(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaEsquemasPrecioModulo|RespuestaEsquemaPrecioElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/esquemasprecio"; break; case "empresa-id": url = "{empresa}/contabilidad/esquemasprecio/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadEsquemasprecio'");}  return this.API_CALL<RespuestaEsquemasPrecioModulo|RespuestaEsquemaPrecioElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadEsquemasprecio(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbEsquemaPrecio|null):Observable<RespuestaEsquemaPrecioElemento>{ const url = "{empresa}/contabilidad/esquemasprecio"; return this.API_CALL<RespuestaEsquemaPrecioElemento>("POST", url, variables, querystrings, body); }
    public PATCH_ContabilidadEsquemasprecio(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbEsquemaPrecio|null):Observable<RespuestaEsquemaPrecioElemento>{ const url = "{empresa}/contabilidad/esquemasprecio/{id}"; return this.API_CALL<RespuestaEsquemaPrecioElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_ContabilidadEsquemasprecio(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contabilidad/esquemasprecio/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ContabilidadMonedas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaMonedasModulo|RespuestaMonedaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contabilidad/monedas"; break; case "empresa-id": url = "{empresa}/contabilidad/monedas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_ContabilidadMonedas'");}  return this.API_CALL<RespuestaMonedasModulo|RespuestaMonedaElemento>("GET", url, variables, querystrings); }
    public POST_ContabilidadMonedas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbMoneda|null):Observable<RespuestaMonedaElemento>{ const url = "{empresa}/contabilidad/monedas"; return this.API_CALL<RespuestaMonedaElemento>("POST", url, variables, querystrings, body); }
    public GET_RutaLugares(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRutaLugaresModulo|RespuestaRutaLugarElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/ruta/lugares"; break; case "empresa-id": url = "{empresa}/ruta/lugares/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_RutaLugares'");}  return this.API_CALL<RespuestaRutaLugaresModulo|RespuestaRutaLugarElemento>("GET", url, variables, querystrings); }
    public POST_RutaLugares(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbRutaLugar|null):Observable<RespuestaRutaLugarElemento>{ const url = "{empresa}/ruta/lugares"; return this.API_CALL<RespuestaRutaLugarElemento>("POST", url, variables, querystrings, body); }
    public DELETE_RutaLugares(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/ruta/lugares/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public PATCH_RutaLugares(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbRutaLugar|null):Observable<RespuestaRutaLugarElemento>{ const url = "{empresa}/ruta/lugares/{id}"; return this.API_CALL<RespuestaRutaLugarElemento>("PATCH", url, variables, querystrings, body); }
    public GET_RutaCartasporte(variables?:nd_uEmpresa|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaCartasPorteModulo>{ const url = "{empresa}/ruta/cartasporte"; return this.API_CALL<RespuestaCartasPorteModulo>("GET", url, variables, querystrings); }
    public POST_RutaCartasporte(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbCartaPorte|null):Observable<RespuestaCartaPorteElemento>{ const url = "{empresa}/ruta/cartasporte"; return this.API_CALL<RespuestaCartaPorteElemento>("POST", url, variables, querystrings, body); }
    public POST_RutaCartasporteQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaCartasPorteModulo>{ const url = "{empresa}/ruta/cartasporte/query"; return this.API_CALL<RespuestaCartasPorteModulo>("POST", url, variables, querystrings, body); }
    public GET_RutaCartasporteTimbrar(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaCartaPorteElemento>{ const url = "{empresa}/ruta/cartasporte/{id}/timbrar"; return this.API_CALL<RespuestaCartaPorteElemento>("GET", url, variables, querystrings); }
    public GET_RutaAsignaciones(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRutaAsignacionesModulo|RespuestaRutaAsignacionElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/ruta/asignaciones"; break; case "empresa-id": url = "{empresa}/ruta/asignaciones/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_RutaAsignaciones'");}  return this.API_CALL<RespuestaRutaAsignacionesModulo|RespuestaRutaAsignacionElemento>("GET", url, variables, querystrings); }
    public POST_RutaAsignaciones(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbRutaAsignacion|null):Observable<RespuestaRutaAsignacionElemento>{ const url = "{empresa}/ruta/asignaciones"; return this.API_CALL<RespuestaRutaAsignacionElemento>("POST", url, variables, querystrings, body); }
    public DELETE_RutaAsignaciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/ruta/asignaciones/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public PATCH_RutaAsignaciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbRutaAsignacionExistente|null):Observable<RespuestaRutaAsignacionElemento>{ const url = "{empresa}/ruta/asignaciones/{id}"; return this.API_CALL<RespuestaRutaAsignacionElemento>("PATCH", url, variables, querystrings, body); }
    public POST_RutaAsignacionesQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaRutaAsignacionesModulo>{ const url = "{empresa}/ruta/asignaciones/query"; return this.API_CALL<RespuestaRutaAsignacionesModulo>("POST", url, variables, querystrings, body); }
    public PATCH_RutaAsignacionesTerminar(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/ruta/asignaciones/{id}/terminar"; return this.API_CALL<RespuestaBase>("PATCH", url, variables, querystrings, body); }
    public GET_RutaCobroformaspago(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRutaCobroFormaPagoModulo|RespuestaRutaCobroFormaPagoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/ruta/cobroformaspago"; break; case "empresa-id": url = "{empresa}/ruta/cobroformaspago/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_RutaCobroformaspago'");}  return this.API_CALL<RespuestaRutaCobroFormaPagoModulo|RespuestaRutaCobroFormaPagoElemento>("GET", url, variables, querystrings); }
    public POST_RutaCobroformaspago(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbRutaCobroFormaPago|null):Observable<RespuestaRutaCobroFormaPagoElemento>{ const url = "{empresa}/ruta/cobroformaspago"; return this.API_CALL<RespuestaRutaCobroFormaPagoElemento>("POST", url, variables, querystrings, body); }
    public DELETE_RutaCobroformaspago(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/ruta/cobroformaspago/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public PATCH_RutaCobroformaspago(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbRutaCobroFormaPago|null):Observable<RespuestaRutaCobroFormaPagoElemento>{ const url = "{empresa}/ruta/cobroformaspago/{id}"; return this.API_CALL<RespuestaRutaCobroFormaPagoElemento>("PATCH", url, variables, querystrings, body); }
    public GET_RutaRutas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRutasModulo|RespuestaRutaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/ruta/rutas"; break; case "empresa-id": url = "{empresa}/ruta/rutas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_RutaRutas'");}  return this.API_CALL<RespuestaRutasModulo|RespuestaRutaElemento>("GET", url, variables, querystrings); }
    public POST_RutaRutas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbRuta|null):Observable<RespuestaRutaElemento>{ const url = "{empresa}/ruta/rutas"; return this.API_CALL<RespuestaRutaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_RutaRutas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbRuta|null):Observable<RespuestaRutaElemento>{ const url = "{empresa}/ruta/rutas/{id}"; return this.API_CALL<RespuestaRutaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_RutaRutas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/ruta/rutas/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_RutaRutasDetalles(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaDetallesRutaElemento>{ const url = "{empresa}/ruta/rutas/{id}/detalles"; return this.API_CALL<RespuestaDetallesRutaElemento>("GET", url, variables, querystrings); }
    public GET_InventarioCategorias(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaCategoriasModulo|RespuestaCategoriaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/inventario/categorias"; break; case "empresa-id": url = "{empresa}/inventario/categorias/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_InventarioCategorias'");}  return this.API_CALL<RespuestaCategoriasModulo|RespuestaCategoriaElemento>("GET", url, variables, querystrings); }
    public POST_InventarioCategorias(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbCategoria|null):Observable<RespuestaCategoriaElemento>{ const url = "{empresa}/inventario/categorias"; return this.API_CALL<RespuestaCategoriaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_InventarioCategorias(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbCategoria|null):Observable<RespuestaCategoriaElemento>{ const url = "{empresa}/inventario/categorias/{id}"; return this.API_CALL<RespuestaCategoriaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_InventarioCategorias(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/inventario/categorias/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_InventarioCategoriasQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaCategoriasModulo>{ const url = "{empresa}/inventario/categorias/query"; return this.API_CALL<RespuestaCategoriasModulo>("POST", url, variables, querystrings, body); }
    public GET_InventarioCategoriasProductos(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaProductosDeCategoria>{ const url = "{empresa}/inventario/categorias/{id}/productos"; return this.API_CALL<RespuestaProductosDeCategoria>("GET", url, variables, querystrings); }
    public GET_InventarioMarcas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaMarcasModulo|RespuestaMarcaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/inventario/marcas"; break; case "empresa-id": url = "{empresa}/inventario/marcas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_InventarioMarcas'");}  return this.API_CALL<RespuestaMarcasModulo|RespuestaMarcaElemento>("GET", url, variables, querystrings); }
    public POST_InventarioMarcas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbMarca|null):Observable<RespuestaMarcaElemento>{ const url = "{empresa}/inventario/marcas"; return this.API_CALL<RespuestaMarcaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_InventarioMarcas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbMarca|null):Observable<RespuestaMarcaElemento>{ const url = "{empresa}/inventario/marcas/{id}"; return this.API_CALL<RespuestaMarcaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_InventarioMarcas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/inventario/marcas/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_InventarioMarcasQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaMarcasModulo>{ const url = "{empresa}/inventario/marcas/query"; return this.API_CALL<RespuestaMarcasModulo>("POST", url, variables, querystrings, body); }
    public GET_InventarioPresentacionesdestacadas(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaPresentacionesDestacadasModulo|RespuestaPresentacionDestacadaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/inventario/presentacionesdestacadas"; break; case "empresa-id": url = "{empresa}/inventario/presentacionesdestacadas/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_InventarioPresentacionesdestacadas'");}  return this.API_CALL<RespuestaPresentacionesDestacadasModulo|RespuestaPresentacionDestacadaElemento>("GET", url, variables, querystrings); }
    public POST_InventarioPresentacionesdestacadas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbPresentacionDestacada|null):Observable<RespuestaPresentacionDestacadaElemento>{ const url = "{empresa}/inventario/presentacionesdestacadas"; return this.API_CALL<RespuestaPresentacionDestacadaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_InventarioPresentacionesdestacadas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbPresentacionDestacada|null):Observable<RespuestaPresentacionDestacadaElemento>{ const url = "{empresa}/inventario/presentacionesdestacadas/{id}"; return this.API_CALL<RespuestaPresentacionDestacadaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_InventarioPresentacionesdestacadas(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/inventario/presentacionesdestacadas/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_InventarioExistenciaQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaExistenciasModulo>{ const url = "{empresa}/inventario/existencia/query"; return this.API_CALL<RespuestaExistenciasModulo>("POST", url, variables, querystrings, body); }
    public GET_InventarioProductos(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaProductosModulo|RespuestaProductoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/inventario/productos"; break; case "empresa-id": url = "{empresa}/inventario/productos/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_InventarioProductos'");}  return this.API_CALL<RespuestaProductosModulo|RespuestaProductoElemento>("GET", url, variables, querystrings); }
    public POST_InventarioProductos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbProducto|null):Observable<RespuestaProductoElemento>{ const url = "{empresa}/inventario/productos"; return this.API_CALL<RespuestaProductoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_InventarioProductos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbProducto|null):Observable<RespuestaProductoElemento>{ const url = "{empresa}/inventario/productos/{id}"; return this.API_CALL<RespuestaProductoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_InventarioProductos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/inventario/productos/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_InventarioProductosQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaProductosModulo>{ const url = "{empresa}/inventario/productos/query"; return this.API_CALL<RespuestaProductosModulo>("POST", url, variables, querystrings, body); }
    public GET_InventarioPresentaciones(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaPresentacionesModulo|RespuestaPresentacionElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/inventario/presentaciones"; break; case "empresa-id": url = "{empresa}/inventario/presentaciones/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_InventarioPresentaciones'");}  return this.API_CALL<RespuestaPresentacionesModulo|RespuestaPresentacionElemento>("GET", url, variables, querystrings); }
    public POST_InventarioPresentaciones(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbPresentacion|null):Observable<RespuestaPresentacionElemento>{ const url = "{empresa}/inventario/presentaciones"; return this.API_CALL<RespuestaPresentacionElemento>("POST", url, variables, querystrings, body); }
    public PATCH_InventarioPresentaciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbPresentacion|null):Observable<RespuestaPresentacionElemento>{ const url = "{empresa}/inventario/presentaciones/{id}"; return this.API_CALL<RespuestaPresentacionElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_InventarioPresentaciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/inventario/presentaciones/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_InventarioPresentacionesQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaPresentacionesModulo>{ const url = "{empresa}/inventario/presentaciones/query"; return this.API_CALL<RespuestaPresentacionesModulo>("POST", url, variables, querystrings, body); }
    public GET_InventarioPresentacionesCostos(variables?:nd_uEmpresa|null, querystrings?:nd_qAlmacenIdMarcaIdPresentacionId|null):Observable<RespuestaCostoPresentacion>{ const url = "{empresa}/inventario/presentaciones/costos"; return this.API_CALL<RespuestaCostoPresentacion>("GET", url, variables, querystrings); }
    public GET_InventarioRestriccionesventa(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRestriccionesVentaModulo|RespuestaRestriccionVentaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/inventario/restriccionesventa"; break; case "empresa-id": url = "{empresa}/inventario/restriccionesventa/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_InventarioRestriccionesventa'");}  return this.API_CALL<RespuestaRestriccionesVentaModulo|RespuestaRestriccionVentaElemento>("GET", url, variables, querystrings); }
    public POST_InventarioRestriccionesventa(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbRestriccionVenta|null):Observable<RespuestaRestriccionVentaElemento>{ const url = "{empresa}/inventario/restriccionesventa"; return this.API_CALL<RespuestaRestriccionVentaElemento>("POST", url, variables, querystrings, body); }
    public PATCH_InventarioRestriccionesventa(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbRestriccionVenta|null):Observable<RespuestaRestriccionVentaElemento>{ const url = "{empresa}/inventario/restriccionesventa/{id}"; return this.API_CALL<RespuestaRestriccionVentaElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_InventarioRestriccionesventa(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/inventario/restriccionesventa/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_InventarioPresentacionesExistencias(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaPresentacionExistencias>{ const url = "{empresa}/inventario/presentaciones/{id}/existencias"; return this.API_CALL<RespuestaPresentacionExistencias>("GET", url, variables, querystrings); }
    public GET_InventarioGrupospresentaciones(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaGruposPresentacionesModulo|RespuestaGrupoPresentacionElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/inventario/grupospresentaciones"; break; case "empresa-id": url = "{empresa}/inventario/grupospresentaciones/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_InventarioGrupospresentaciones'");}  return this.API_CALL<RespuestaGruposPresentacionesModulo|RespuestaGrupoPresentacionElemento>("GET", url, variables, querystrings); }
    public POST_InventarioGrupospresentaciones(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbGrupoPresentacion|null):Observable<RespuestaGrupoPresentacionElemento>{ const url = "{empresa}/inventario/grupospresentaciones"; return this.API_CALL<RespuestaGrupoPresentacionElemento>("POST", url, variables, querystrings, body); }
    public PATCH_InventarioGrupospresentaciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbGrupoPresentacion|null):Observable<RespuestaGrupoPresentacionElemento>{ const url = "{empresa}/inventario/grupospresentaciones/{id}"; return this.API_CALL<RespuestaGrupoPresentacionElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_InventarioGrupospresentaciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/inventario/grupospresentaciones/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_InventarioGrupospresentacionesPresentaciones(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaPresentacionesDeGrupoPresentacion>{ const url = "{empresa}/inventario/grupospresentaciones/{id}/presentaciones"; return this.API_CALL<RespuestaPresentacionesDeGrupoPresentacion>("GET", url, variables, querystrings); }
    public GET_Documentos(variables?:nd_uEmpresa|nd_uEmpresaId|nd_uAleatorioEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaDocumentosModulo|RespuestaDocumentoElemento|RespuestaDocumentoPublico>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/documentos"; break; case "empresa-id": url = "{empresa}/documentos/{id}"; break; case "aleatorio-empresa-id": url = "{empresa}/documentos/{id}/{aleatorio}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_Documentos'");}  return this.API_CALL<RespuestaDocumentosModulo|RespuestaDocumentoElemento|RespuestaDocumentoPublico>("GET", url, variables, querystrings); }
    public POST_Documentos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbDocumento|null):Observable<RespuestaDocumentoElemento>{ const url = "{empresa}/documentos"; return this.API_CALL<RespuestaDocumentoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_Documentos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbDocumento|null):Observable<RespuestaDocumentoElemento>{ const url = "{empresa}/documentos/{id}"; return this.API_CALL<RespuestaDocumentoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_Documentos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/documentos/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_DocumentosQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaDocumentosModulo>{ const url = "{empresa}/documentos/query"; return this.API_CALL<RespuestaDocumentosModulo>("POST", url, variables, querystrings, body); }
    public GET_DocumentosCobrosporaplicar(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaCobrosPorAplicar>{ const url = "{empresa}/documentos/cobrosporaplicar"; return this.API_CALL<RespuestaCobrosPorAplicar>("GET", url, variables, querystrings); }
    public GET_DocumentosTraspasosporaceptar(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaTranspasosPorAceptar>{ const url = "{empresa}/documentos/traspasosporaceptar"; return this.API_CALL<RespuestaTranspasosPorAceptar>("GET", url, variables, querystrings); }
    public GET_DocumentosComprasporasociar(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaComprasPorAsociar>{ const url = "{empresa}/documentos/comprasporasociar"; return this.API_CALL<RespuestaComprasPorAsociar>("GET", url, variables, querystrings); }
    public GET_DocumentosSurtibles(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaDocumentosModulo>{ const url = "{empresa}/documentos/surtibles"; return this.API_CALL<RespuestaDocumentosModulo>("GET", url, variables, querystrings); }
    public GET_DocumentosObtenerparasurtir(variables?:nd_uEmpresaFolio|null, querystrings?:null):Observable<RespuestaObtenerDocumentoParaSurtir>{ const url = "{empresa}/documentos/{folio}/obtenerparasurtir"; return this.API_CALL<RespuestaObtenerDocumentoParaSurtir>("GET", url, variables, querystrings); }
    public POST_DocumentosIndicarcantidadsurtida(variables?:nd_uEmpresaFolio|null, querystrings?:null, body?:rbIndicarCantidadSurtida|null):Observable<RespuestaBase>{ const url = "{empresa}/documentos/{folio}/indicarcantidadsurtida"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public POST_DocumentosRevisarcantidadsurtida(variables?:nd_uEmpresaFolio|null, querystrings?:null, body?:rbIndicarCantidadSurtida|null):Observable<RespuestaBase>{ const url = "{empresa}/documentos/{folio}/revisarcantidadsurtida"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_DocumentosEstadoSAT(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaEstadoCFDISAT>{ const url = "{empresa}/documentos/{id}/estadoSAT"; return this.API_CALL<RespuestaEstadoCFDISAT>("GET", url, variables, querystrings); }
    public POST_DocumentosAceptar_traspaso(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaAceptarTraspaso>{ const url = "{empresa}/documentos/{id}/aceptar_traspaso"; return this.API_CALL<RespuestaAceptarTraspaso>("POST", url, variables, querystrings, body); }
    public POST_DocumentosVincular_facturarecibida(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbDocumentoVincularFacturaRecibida|null):Observable<RespuestaBase>{ const url = "{empresa}/documentos/{id}/vincular_facturarecibida"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public POST_DocumentosDuplicar(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbDocumentoDuplicar|null):Observable<RespuestaDocumentoDuplicar>{ const url = "{empresa}/documentos/{id}/duplicar"; return this.API_CALL<RespuestaDocumentoDuplicar>("POST", url, variables, querystrings, body); }
    public PATCH_Detallesentrada(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbDocumentoDetalleEntrada|null):Observable<RespuestaBase>{ const url = "{empresa}/detallesentrada/{id}"; return this.API_CALL<RespuestaBase>("PATCH", url, variables, querystrings, body); }
    public GET_DocumentosAleatorio(variables?:nd_uEmpresaFolioRfc|null, querystrings?:null):Observable<RespuestaDocumentoAleatorio>{ const url = "{empresa}/documentos/{rfc}/{folio}/aleatorio"; return this.API_CALL<RespuestaDocumentoAleatorio>("GET", url, variables, querystrings); }
    public GET_DocumentosDetalles(variables?:nd_uAleatorioEmpresaId|null, querystrings?:null):Observable<RespuestaDocumentoDetallePublico>{ const url = "{empresa}/documentos/{id}/{aleatorio}/detalles"; return this.API_CALL<RespuestaDocumentoDetallePublico>("GET", url, variables, querystrings); }
    public GET_DocumentosArchivos(variables?:nd_uAleatorioEmpresaId|null, querystrings?:null):Observable<RespuestaDocumentoArchivo>{ const url = "{empresa}/documentos/{id}/{aleatorio}/archivos"; return this.API_CALL<RespuestaDocumentoArchivo>("GET", url, variables, querystrings); }
    public POST_DocumentosCobro_url(variables?:nd_uAleatorioEmpresaId|null, querystrings?:null, body?:rbDocumentoCobro|null):Observable<RespuestaDocumentoCobro>{ const url = "{empresa}/documentos/{id}/{aleatorio}/cobro_url"; return this.API_CALL<RespuestaDocumentoCobro>("POST", url, variables, querystrings, body); }
    public GET_DocumentosOpenpay(variables?:nd_uAleatorioEmpresaIdOpenpayId|null, querystrings?:null):Observable<RespuestaBase>{ const url = "{empresa}/documentos/{id}/{aleatorio}/openpay/{openpay_id}"; return this.API_CALL<RespuestaBase>("GET", url, variables, querystrings); }
    public GET_MovimientoTiposdocumento(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaTiposDocumentoModulo|RespuestaTipoDocumentoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/movimiento/tiposdocumento"; break; case "empresa-id": url = "{empresa}/movimiento/tiposdocumento/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_MovimientoTiposdocumento'");}  return this.API_CALL<RespuestaTiposDocumentoModulo|RespuestaTipoDocumentoElemento>("GET", url, variables, querystrings); }
    public POST_MovimientoTiposdocumento(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbTipoDocumento|null):Observable<RespuestaTipoDocumentoElemento>{ const url = "{empresa}/movimiento/tiposdocumento"; return this.API_CALL<RespuestaTipoDocumentoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_MovimientoTiposdocumento(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbTipoDocumento|null):Observable<RespuestaTipoDocumentoElemento>{ const url = "{empresa}/movimiento/tiposdocumento/{id}"; return this.API_CALL<RespuestaTipoDocumentoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_MovimientoTiposdocumento(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/movimiento/tiposdocumento/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_MovimientoTiposdocumentoAsignados(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaTipoDocumentoAsignados>{ const url = "{empresa}/movimiento/tiposdocumento/asignados"; return this.API_CALL<RespuestaTipoDocumentoAsignados>("GET", url, variables, querystrings); }
    public GET_MovimientoTiposdocumentoDuplicables(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaTipoDocumentoAsignados>{ const url = "{empresa}/movimiento/tiposdocumento/duplicables"; return this.API_CALL<RespuestaTipoDocumentoAsignados>("GET", url, variables, querystrings); }
    public GET_MovimientoTiposdocumentoRequisitos(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaTipoDocumentoRequisitos>{ const url = "{empresa}/movimiento/tiposdocumento/{id}/requisitos"; return this.API_CALL<RespuestaTipoDocumentoRequisitos>("GET", url, variables, querystrings); }
    public GET_MovimientoFormatosdocumento(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaFormatosDocumentoModulo|RespuestaFormatoDocumentoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/movimiento/formatosdocumento"; break; case "empresa-id": url = "{empresa}/movimiento/formatosdocumento/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_MovimientoFormatosdocumento'");}  return this.API_CALL<RespuestaFormatosDocumentoModulo|RespuestaFormatoDocumentoElemento>("GET", url, variables, querystrings); }
    public POST_MovimientoFormatosdocumento(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbFormatoDocumento|null):Observable<RespuestaFormatoDocumentoElemento>{ const url = "{empresa}/movimiento/formatosdocumento"; return this.API_CALL<RespuestaFormatoDocumentoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_MovimientoFormatosdocumento(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbFormatoDocumento|null):Observable<RespuestaFormatoDocumentoElemento>{ const url = "{empresa}/movimiento/formatosdocumento/{id}"; return this.API_CALL<RespuestaFormatoDocumentoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_MovimientoFormatosdocumento(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/movimiento/formatosdocumento/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_MovimientoFolios(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaFoliosDocumentoModulo|RespuestaFolioDocumentoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/movimiento/folios"; break; case "empresa-id": url = "{empresa}/movimiento/folios/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_MovimientoFolios'");}  return this.API_CALL<RespuestaFoliosDocumentoModulo|RespuestaFolioDocumentoElemento>("GET", url, variables, querystrings); }
    public POST_MovimientoFolios(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbFolioDocumento|null):Observable<RespuestaFolioDocumentoElemento>{ const url = "{empresa}/movimiento/folios"; return this.API_CALL<RespuestaFolioDocumentoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_MovimientoFolios(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbFolioDocumento|null):Observable<RespuestaFolioDocumentoElemento>{ const url = "{empresa}/movimiento/folios/{id}"; return this.API_CALL<RespuestaFolioDocumentoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_MovimientoFolios(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/movimiento/folios/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_Estadosdecuenta(variables?:nd_uClienteIdEmpresa|null, querystrings?:nd_qDiasDeHistorial|null):Observable<RespuestaEstadoDeCuenta>{ const url = "{empresa}/estados-de-cuenta/{cliente_id}"; return this.API_CALL<RespuestaEstadoDeCuenta>("GET", url, variables, querystrings); }
    public GET_ContactoPedidosactivos(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaPedidosActivos>{ const url = "{empresa}/contacto/{id}/pedidosactivos"; return this.API_CALL<RespuestaPedidosActivos>("GET", url, variables, querystrings); }
    public GET_ContactoCobrosporaplicar(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaCobrosPorAplicarContacto>{ const url = "{empresa}/contacto/{id}/cobrosporaplicar"; return this.API_CALL<RespuestaCobrosPorAplicarContacto>("GET", url, variables, querystrings); }
    public GET_Contactos(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistrosTipo|null):Observable<RespuestaContactosModulo|RespuestaContactoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/contactos"; break; case "empresa-id": url = "{empresa}/contactos/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_Contactos'");}  return this.API_CALL<RespuestaContactosModulo|RespuestaContactoElemento>("GET", url, variables, querystrings); }
    public POST_Contactos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbContacto|null):Observable<RespuestaContactoElemento>{ const url = "{empresa}/contactos"; return this.API_CALL<RespuestaContactoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_Contactos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbContacto|null):Observable<RespuestaContactoElemento>{ const url = "{empresa}/contactos/{id}"; return this.API_CALL<RespuestaContactoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_Contactos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/contactos/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_ContactosQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaContactosModulo>{ const url = "{empresa}/contactos/query"; return this.API_CALL<RespuestaContactosModulo>("POST", url, variables, querystrings, body); }
    public POST_HerramientasDocumentosconpresentacion(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbHerramientaDocumentosConPresentacion|null):Observable<RespuestaHerramientaDocumentosConPresentacion>{ const url = "{empresa}/herramientas/documentosconpresentacion"; return this.API_CALL<RespuestaHerramientaDocumentosConPresentacion>("POST", url, variables, querystrings, body); }
    public GET_HerramientasPrecios(variables?:nd_uEmpresa|null, querystrings?:nd_qGrupopresentacionIdMarcaIdPresentacionId|null):Observable<RespuestaHerramientaPrecios>{ const url = "{empresa}/herramientas/precios"; return this.API_CALL<RespuestaHerramientaPrecios>("GET", url, variables, querystrings); }
    public GET_HerramientasListadeprecios(variables?:nd_uEmpresa|null, querystrings?:nd_qEsquemaprecioIdGrupopresentacionIdMarcaIdPresentacionId|null):Observable<RespuestaHerramientaListaDePrecios>{ const url = "{empresa}/herramientas/listadeprecios"; return this.API_CALL<RespuestaHerramientaListaDePrecios>("GET", url, variables, querystrings); }
    public GET_EstadisticaPorsurtir(variables?:nd_uAlmacenIdEmpresaMarcaId|null, querystrings?:null):Observable<RespuestaReportePorSurtir>{ const url = "{empresa}/estadistica/porsurtir/{almacen_id}/{marca_id}"; return this.API_CALL<RespuestaReportePorSurtir>("GET", url, variables, querystrings); }
    public GET_EstadisticaCobrospormarca(variables?:nd_uEmpresa|null, querystrings?:nd_qFinInicio|null):Observable<RespuestaCobranzaPorMarca>{ const url = "{empresa}/estadistica/cobrospormarca"; return this.API_CALL<RespuestaCobranzaPorMarca>("GET", url, variables, querystrings); }
    public GET_EstadisticaUtilidadpordetalle(variables?:nd_uEmpresa|null, querystrings?:nd_qAlmacenIdFinInicioMarcaIdPresentacionId|null):Observable<RespuestaUtilidadPorDetalle>{ const url = "{empresa}/estadistica/utilidadpordetalle"; return this.API_CALL<RespuestaUtilidadPorDetalle>("GET", url, variables, querystrings); }
    public POST_EstadisticaUnidadesdesplazadas(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbUnidadesDesplazadas|null):Observable<RespuestaUnidadesDesplazadas>{ const url = "{empresa}/estadistica/unidadesdesplazadas"; return this.API_CALL<RespuestaUnidadesDesplazadas>("POST", url, variables, querystrings, body); }
    public POST_EstadisticaTiempocobranza(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbTiempoCobranza|null):Observable<RespuestaTiempoCobranza>{ const url = "{empresa}/estadistica/tiempocobranza"; return this.API_CALL<RespuestaTiempoCobranza>("POST", url, variables, querystrings, body); }
    public GET_EstadisticaCobrosconimpuestos(variables?:nd_uEmpresa|null, querystrings?:nd_qAlmacenIdFinInicio|null):Observable<RespuestaCobranzaPorMarca>{ const url = "{empresa}/estadistica/cobrosconimpuestos"; return this.API_CALL<RespuestaCobranzaPorMarca>("GET", url, variables, querystrings); }
    public GET_RutaEstadisticaResumenporrutaasignadaactiva(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaResumenPorRutaAsignadaActiva>{ const url = "{empresa}/ruta/estadistica/resumenporrutaasignadaactiva"; return this.API_CALL<RespuestaResumenPorRutaAsignadaActiva>("GET", url, variables, querystrings); }
    public POST_EstadisticaDocumentossurtidos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbDocumentosSurtidos|null):Observable<RespuestaDocumentosSurtidos>{ const url = "{empresa}/estadistica/documentossurtidos"; return this.API_CALL<RespuestaDocumentosSurtidos>("POST", url, variables, querystrings, body); }
    public GET_BiEmpleadodocumento(variables?:nd_uEmpresa|null, querystrings?:nd_qFinInicio|null):Observable<RespuestaBIEmpleadoDocumento>{ const url = "{empresa}/bi/empleado-documento"; return this.API_CALL<RespuestaBIEmpleadoDocumento>("GET", url, variables, querystrings); }
    public GET_BiPresentacionventa(variables?:nd_uEmpresa|null, querystrings?:nd_qFinInicio|null):Observable<RespuestaBIVentaPresentacion>{ const url = "{empresa}/bi/presentacion-venta"; return this.API_CALL<RespuestaBIVentaPresentacion>("GET", url, variables, querystrings); }
    public GET_BiPresentacionenriesgo(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaBIPresentacionEnRiesgo>{ const url = "{empresa}/bi/presentacion-en-riesgo"; return this.API_CALL<RespuestaBIPresentacionEnRiesgo>("GET", url, variables, querystrings); }
    public GET_AewebCamposadicionales(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaCamposAdicionalesModulo|RespuestaCampoAdicionalElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/aeweb/camposadicionales"; break; case "empresa-id": url = "{empresa}/aeweb/camposadicionales/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_AewebCamposadicionales'");}  return this.API_CALL<RespuestaCamposAdicionalesModulo|RespuestaCampoAdicionalElemento>("GET", url, variables, querystrings); }
    public POST_AewebCamposadicionales(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbCampoAdicional|null):Observable<RespuestaCampoAdicionalElemento>{ const url = "{empresa}/aeweb/camposadicionales"; return this.API_CALL<RespuestaCampoAdicionalElemento>("POST", url, variables, querystrings, body); }
    public PATCH_AewebCamposadicionales(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbCampoAdicional|null):Observable<RespuestaCampoAdicionalElemento>{ const url = "{empresa}/aeweb/camposadicionales/{id}"; return this.API_CALL<RespuestaCampoAdicionalElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_AewebCamposadicionales(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/aeweb/camposadicionales/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_AewebDefinicionesexpedientecontacto(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaDefinicionesExpedienteContactoModulo|RespuestaDefinicionExpedienteContactoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/aeweb/definicionesexpedientecontacto"; break; case "empresa-id": url = "{empresa}/aeweb/definicionesexpedientecontacto/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_AewebDefinicionesexpedientecontacto'");}  return this.API_CALL<RespuestaDefinicionesExpedienteContactoModulo|RespuestaDefinicionExpedienteContactoElemento>("GET", url, variables, querystrings); }
    public POST_AewebDefinicionesexpedientecontacto(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbDefinicionExpedienteContacto|null):Observable<RespuestaDefinicionExpedienteContactoElemento>{ const url = "{empresa}/aeweb/definicionesexpedientecontacto"; return this.API_CALL<RespuestaDefinicionExpedienteContactoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_AewebDefinicionesexpedientecontacto(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbDefinicionExpedienteContacto|null):Observable<RespuestaDefinicionExpedienteContactoElemento>{ const url = "{empresa}/aeweb/definicionesexpedientecontacto/{id}"; return this.API_CALL<RespuestaDefinicionExpedienteContactoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_AewebDefinicionesexpedientecontacto(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/aeweb/definicionesexpedientecontacto/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_TpvConfiguracion(variables?:nd_uEmpresa|null, querystrings?:null):Observable<RespuestaAppConfiguracion>{ const url = "{empresa}/tpv/configuracion"; return this.API_CALL<RespuestaAppConfiguracion>("GET", url, variables, querystrings); }
    public GET_TpvClientesAutorizaciones(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaClientesAutorizacionesActivas>{ const url = "{empresa}/tpv/clientes/{id}/autorizaciones"; return this.API_CALL<RespuestaClientesAutorizacionesActivas>("GET", url, variables, querystrings); }
    public POST_TpvDocumentos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbPedidoTPV|null):Observable<RespuestaTPVAgregarDocumento>{ const url = "{empresa}/tpv/documentos"; return this.API_CALL<RespuestaTPVAgregarDocumento>("POST", url, variables, querystrings, body); }
    public POST_AppLogin(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbAppLogin|null):Observable<RespuestaAppLogin>{ const url = "{empresa}/app/login"; return this.API_CALL<RespuestaAppLogin>("POST", url, variables, querystrings, body); }
    public GET_AlmacenInventarioProcesos(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaInventarioProcesosModulo|RespuestaInventarioProcesoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/almacen/inventario/procesos"; break; case "empresa-id": url = "{empresa}/almacen/inventario/procesos/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_AlmacenInventarioProcesos'");}  return this.API_CALL<RespuestaInventarioProcesosModulo|RespuestaInventarioProcesoElemento>("GET", url, variables, querystrings); }
    public POST_AlmacenInventarioProcesos(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbInventarioProceso|null):Observable<RespuestaInventarioProcesoElemento>{ const url = "{empresa}/almacen/inventario/procesos"; return this.API_CALL<RespuestaInventarioProcesoElemento>("POST", url, variables, querystrings, body); }
    public PATCH_AlmacenInventarioProcesos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbInventarioProceso|null):Observable<RespuestaInventarioProcesoElemento>{ const url = "{empresa}/almacen/inventario/procesos/{id}"; return this.API_CALL<RespuestaInventarioProcesoElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_AlmacenInventarioProcesos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/almacen/inventario/procesos/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_AlmacenInventarioProcesosConteos(variables?:nd_uEmpresaId|nd_uEmpresaIdPresentacionId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaInventarioProcesoConteoConteosModulo|RespuestaInventarioProcesoConteoElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa-id": url = "{empresa}/almacen/inventario/procesos/{id}/conteos"; break; case "empresa-id-presentacion_id": url = "{empresa}/almacen/inventario/procesos/{id}/conteos/{presentacion_id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_AlmacenInventarioProcesosConteos'");}  return this.API_CALL<RespuestaInventarioProcesoConteoConteosModulo|RespuestaInventarioProcesoConteoElemento>("GET", url, variables, querystrings); }
    public POST_AlmacenInventarioProcesosConteos(variables?:nd_uEmpresaIdPresentacionId|null, querystrings?:null, body?:rbInventarioProcesoConteo|null):Observable<RespuestaBase>{ const url = "{empresa}/almacen/inventario/procesos/{id}/conteos/{presentacion_id}"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public PATCH_AlmacenInventarioProcesosConteos(variables?:nd_uEmpresaIdPresentacionId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/almacen/inventario/procesos/{id}/conteos/{presentacion_id}"; return this.API_CALL<RespuestaBase>("PATCH", url, variables, querystrings, body); }
    public DELETE_AlmacenInventarioProcesosConteos(variables?:nd_uEmpresaIdPresentacionId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/almacen/inventario/procesos/{id}/conteos/{presentacion_id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public GET_ContactosAutorizaciones(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaClientesAutorizaciones>{ const url = "{empresa}/contactos/{id}/autorizaciones"; return this.API_CALL<RespuestaClientesAutorizaciones>("GET", url, variables, querystrings); }
    public POST_ContactosAutorizaciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbClienteAutorizarLimite|null):Observable<RespuestaBase>{ const url = "{empresa}/contactos/{id}/autorizaciones"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_ContactosRegiones(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaRegionesContacto>{ const url = "{empresa}/contactos/{id}/regiones"; return this.API_CALL<RespuestaRegionesContacto>("GET", url, variables, querystrings); }
    public POST_ContactosRegiones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbContactoRegion|null):Observable<RespuestaBase>{ const url = "{empresa}/contactos/{id}/regiones"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_ContactosTelefonos(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaTelefonosContacto>{ const url = "{empresa}/contactos/{id}/telefonos"; return this.API_CALL<RespuestaTelefonosContacto>("GET", url, variables, querystrings); }
    public POST_ContactosTelefonos(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbContactoTelefono|null):Observable<RespuestaBase>{ const url = "{empresa}/contactos/{id}/telefonos"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_ContactosDirecciones(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaDireccionesContacto>{ const url = "{empresa}/contactos/{id}/direcciones"; return this.API_CALL<RespuestaDireccionesContacto>("GET", url, variables, querystrings); }
    public POST_ContactosDirecciones(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbContactoDireccion|null):Observable<RespuestaBase>{ const url = "{empresa}/contactos/{id}/direcciones"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_ContactosComunicaciones(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaComunicacionesContacto>{ const url = "{empresa}/contactos/{id}/comunicaciones"; return this.API_CALL<RespuestaComunicacionesContacto>("GET", url, variables, querystrings); }
    public GET_ContactosExpedientes(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaExpedientesContacto>{ const url = "{empresa}/contactos/{id}/expedientes"; return this.API_CALL<RespuestaExpedientesContacto>("GET", url, variables, querystrings); }
    public POST_ContactosExpedientes(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaInformacionExpedienteContacto>{ const url = "{empresa}/contactos/{id}/expedientes"; return this.API_CALL<RespuestaInformacionExpedienteContacto>("POST", url, variables, querystrings, body); }
    public GET_Cpmx(variables?:nd_uCpEmpresa|null, querystrings?:null):Observable<RespuestaCPs>{ const url = "{empresa}/cpmx/{cp}"; return this.API_CALL<RespuestaCPs>("GET", url, variables, querystrings); }
    public POST_TokenDesbloquear(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/token/{id}/desbloquear"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_AewebApikeys(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaApikeysModulo|RespuestaApikeyElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/aeweb/apikeys"; break; case "empresa-id": url = "{empresa}/aeweb/apikeys/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_AewebApikeys'");}  return this.API_CALL<RespuestaApikeysModulo|RespuestaApikeyElemento>("GET", url, variables, querystrings); }
    public POST_AewebApikeys(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbApikey|null):Observable<RespuestaApikeyElemento>{ const url = "{empresa}/aeweb/apikeys"; return this.API_CALL<RespuestaApikeyElemento>("POST", url, variables, querystrings, body); }
    public PATCH_AewebApikeys(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbApikey|null):Observable<RespuestaApikeyElemento>{ const url = "{empresa}/aeweb/apikeys/{id}"; return this.API_CALL<RespuestaApikeyElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_AewebApikeys(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/aeweb/apikeys/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_AewebApikeysRenovar(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaApikeyElemento>{ const url = "{empresa}/aeweb/apikeys/{id}/renovar"; return this.API_CALL<RespuestaApikeyElemento>("POST", url, variables, querystrings, body); }
    public GET_RhAsistencias(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRHAsistenciasModulo|RespuestaRHAsistenciaElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/rh/asistencias"; break; case "empresa-id": url = "{empresa}/rh/asistencias/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_RhAsistencias'");}  return this.API_CALL<RespuestaRHAsistenciasModulo|RespuestaRHAsistenciaElemento>("GET", url, variables, querystrings); }
    public POST_RhAsistenciasQuery(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbQuery|null):Observable<RespuestaRHAsistenciasModulo>{ const url = "{empresa}/rh/asistencias/query"; return this.API_CALL<RespuestaRHAsistenciasModulo>("POST", url, variables, querystrings, body); }
    public GET_RhAsistenciasDetalles(variables?:nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaRHDetallesAsistenciaModulo>{ const url = "{empresa}/rh/asistencias/{id}/detalles"; return this.API_CALL<RespuestaRHDetallesAsistenciaModulo>("GET", url, variables, querystrings); }
    public POST_RhAsistenciadetalles(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbRHDetalleAsistencia|null):Observable<RespuestaBase>{ const url = "{empresa}/rh/asistenciadetalles"; return this.API_CALL<RespuestaBase>("POST", url, variables, querystrings, body); }
    public GET_RhAsistenciadetalles(variables?:nd_uEmpresaId|null, querystrings?:null):Observable<RespuestaRHDetalleAsistenciaElemento>{ const url = "{empresa}/rh/asistenciadetalles/{id}"; return this.API_CALL<RespuestaRHDetalleAsistenciaElemento>("GET", url, variables, querystrings); }
    public PATCH_RhAsistenciadetalles(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/rh/asistenciadetalles/{id}"; return this.API_CALL<RespuestaBase>("PATCH", url, variables, querystrings, body); }
    public GET_AewebUsuarios(variables?:nd_uEmpresa|nd_uEmpresaId|null, querystrings?:nd_q_BusquedaCamposBusquedaCamposInicioOrdenamientoCamposRegistros|null):Observable<RespuestaUsuariosModulo|RespuestaUsuarioElemento>{ const firma = this.ObtenerFirmaDeVariables(variables); let url:string; switch(firma){case "empresa": url = "{empresa}/aeweb/usuarios"; break; case "empresa-id": url = "{empresa}/aeweb/usuarios/{id}"; break; default: throw new Error("No fue posible determinar la firma del método: 'GET_AewebUsuarios'");}  return this.API_CALL<RespuestaUsuariosModulo|RespuestaUsuarioElemento>("GET", url, variables, querystrings); }
    public POST_AewebUsuarios(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbUsuario|null):Observable<RespuestaUsuarioElemento>{ const url = "{empresa}/aeweb/usuarios"; return this.API_CALL<RespuestaUsuarioElemento>("POST", url, variables, querystrings, body); }
    public PATCH_AewebUsuarios(variables?:nd_uEmpresaId|null, querystrings?:null, body?:rbUsuario|null):Observable<RespuestaUsuarioElemento>{ const url = "{empresa}/aeweb/usuarios/{id}"; return this.API_CALL<RespuestaUsuarioElemento>("PATCH", url, variables, querystrings, body); }
    public DELETE_AewebUsuarios(variables?:nd_uEmpresaId|null, querystrings?:null, body?:null|null):Observable<RespuestaBase>{ const url = "{empresa}/aeweb/usuarios/{id}"; return this.API_CALL<RespuestaBase>("DELETE", url, variables, querystrings, body); }
    public POST_ExtensionDocumentosporimprimir(variables?:nd_uEmpresa|null, querystrings?:null, body?:rbExtensionDocumentoPorImprimir|null):Observable<RespuestaExtensionDocumentoPorImprimir>{ const url = "{empresa}/extension/documentosporimprimir"; return this.API_CALL<RespuestaExtensionDocumentoPorImprimir>("POST", url, variables, querystrings, body); }
}