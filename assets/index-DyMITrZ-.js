import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{n as t,r as n,t as r}from"./vendor-react-C496XQym.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./vendor-redux-CaFEgGxC.js";import{a as u,c as d,i as f,l as ee,n as te,r as ne,s as p,t as m}from"./vendor-apollo-DWkmXvz4.js";import{i as h,n as g,r as _,t as re}from"./vendor-msw-BbsXtFAL.js";import{a as ie,i as v,n as y,o as ae,r as b,t as oe}from"./vendor-router-B2MXXgvj.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var x=typeof p==`function`?p:S;function S(e){return e.replace(/[\s,]+/g,` `).trim()}var C=new Map,w=x===S?null:new WeakMap,T=new Map,se=!0,E=!1;function ce(e){var t=new Set,n=[];return e.definitions.forEach(function(e){if(e.kind===`FragmentDefinition`){var r=e.name.value,i=function(e){return x(e.source.body.substring(e.start,e.end))}(e.loc),a=T.get(r);a&&!a.has(i)?se&&console.warn(`Warning: fragment with name `+r+` already exists.
graphql-tag enforces all fragment names across your application to be unique; read more about
this in the docs: http://dev.apollodata.com/core/fragments.html#unique-names`):a||T.set(r,a=new Set),a.add(i),t.has(i)||(t.add(i),n.push(e))}else n.push(e)}),u(u({},e),{definitions:n})}function D(e){if(Array.isArray(e))return e.map(D);if(e&&typeof e==`object`){var t={};for(var n in e)n!==`loc`&&(t[n]=D(e[n]));return t}return e}function le(e){var t=x(e);if(!C.has(t)){var n=d(e,{experimentalFragmentVariables:E,allowLegacyFragmentVariables:E,experimentalFragmentArguments:E});if(!n||n.kind!==`Document`)throw Error(`Not a valid GraphQL document.`);var r=function(e){var t=e.loc;return t&&(delete t.startToken,delete t.endToken),u(u({},e),{definitions:D(e.definitions)})}(ce(n));C.set(t,r),w?.set(r,t)}return C.get(t)}function O(e){var t=[...arguments].slice(1);typeof e==`string`&&(e=[e]);var n=e[0];return t.forEach(function(t,r){if(t&&t.kind===`Document`){if(w){var i=w.get(t);i===void 0&&(i=x(t.loc.source.body),w.set(t,i)),n+=i}else n+=t.loc.source.body}else n+=t;n+=e[r+1]}),le(n)}var k={gql:O,resetCaches:function(){C.clear(),T.clear()},disableFragmentWarnings:function(){se=!1},enableExperimentalFragmentVariables:function(){E=!0},disableExperimentalFragmentVariables:function(){E=!1}};{let e=O||={};e.gql=k.gql,e.resetCaches=k.resetCaches,e.disableFragmentWarnings=k.disableFragmentWarnings,e.enableExperimentalFragmentVariables=k.enableExperimentalFragmentVariables,e.disableExperimentalFragmentVariables=k.disableExperimentalFragmentVariables}O.default=O;var A=e(n(),1),ue=t(),de=e=>new URL(e,new URL(`/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/`,window.location.origin)).href,j=new Map,M=new Map;function N(){j.clear()}function P(e){if(e?.aborted)throw new DOMException(`Solicitud cancelada`,`AbortError`)}function et(e,t){if(t===`arreglo`){if(!Array.isArray(e))throw Error(`Respuesta inválida`)}else if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`Respuesta inválida`)}async function F(e,t,n){P(n);let r=de(e);if(j.has(r))return j.get(r);if(!M.has(r)){let e=(async()=>{let e=await fetch(r);if(!e.ok)throw Error(`Error HTTP ${e.status}`);let n=await e.json();return et(n,t),j.set(r,n),n})().finally(()=>{M.delete(r)});M.set(r,e)}let i=await M.get(r);return P(n),i}function tt(e=``,t){return F(e?`api/libros?genero=${encodeURIComponent(e)}`:`api/libros`,`arreglo`,t)}function nt(e=``,t){return F(e?`api/prestamos?estado=${encodeURIComponent(e)}`:`api/prestamos`,`arreglo`,t)}var I=o(`biblioteca/cargarGeneros`,async(e,{signal:t})=>function(e){return F(`api/generos`,`arreglo`,e)}(t)),L=o(`biblioteca/cargarLibros`,async(e=``,{signal:t})=>tt(e,t)),R=o(`biblioteca/cargarUsuarios`,async(e,{signal:t})=>function(e){return F(`api/usuarios`,`arreglo`,e)}(t)),z=o(`biblioteca/cargarPrestamos`,async(e=``,{signal:t})=>nt(e,t)),B=o(`biblioteca/cargarResumen`,async(e,{signal:t})=>function(e){return F(`api/resumen`,`objeto`,e)}(t));function V(e){return{datos:e,cargando:!1,error:``,solicitudId:null}}var rt={generos:V([]),libros:V([]),usuarios:V([]),prestamos:V([]),resumen:V(null)};function H(e,t,n){e.addCase(t.pending,(e,t)=>{e[n].cargando=!0,e[n].error=``,e[n].solicitudId=t.meta.requestId}).addCase(t.fulfilled,(e,t)=>{e[n].solicitudId===t.meta.requestId&&(e[n].datos=t.payload,e[n].cargando=!1,e[n].error=``,e[n].solicitudId=null)}).addCase(t.rejected,(e,t)=>{e[n].solicitudId===t.meta.requestId&&(e[n].cargando=!1,e[n].solicitudId=null,t.meta.aborted||(e[n].error=t.error.message||`No fue posible cargar los datos.`))})}var it=c({name:`biblioteca`,initialState:rt,reducers:{},extraReducers:e=>{H(e,I,`generos`),H(e,L,`libros`),H(e,R,`usuarios`),H(e,z,`prestamos`),H(e,B,`resumen`)}}).reducer,U={genero:``,busquedaLibros:``,busquedaUsuarios:``,estadoPrestamos:``},at=c({name:`filtros`,initialState:U,reducers:{establecerGenero(e,t){e.genero=t.payload},establecerBusquedaLibros(e,t){e.busquedaLibros=t.payload},establecerBusquedaUsuarios(e,t){e.busquedaUsuarios=t.payload},establecerEstadoPrestamos(e,t){e.estadoPrestamos=t.payload},restablecerFiltros(){return{...U}}}}),{establecerGenero:ot,establecerBusquedaLibros:st,establecerBusquedaUsuarios:ct,establecerEstadoPrestamos:lt,restablecerFiltros:ut}=at.actions,dt=at.reducer,en=`lecturas-para-todos-tema`,tn=c({name:`tema`,initialState:{modo:`claro`},reducers:{establecerTema(e,t){e.modo=t.payload},alternarTema(e){e.modo=e.modo===`claro`?`oscuro`:`claro`}}}),{establecerTema:nn,alternarTema:rn}=tn.actions,an=tn.reducer,W=[{id:1,titulo:`El hobbit`,autor:`J. R. R. Tolkien`,isbn:`9780007458424`,genero:`Fantasía`,ejemplaresTotales:4},{id:2,titulo:`Harry Potter y la piedra filosofal`,autor:`J. K. Rowling`,isbn:`9788498382662`,genero:`Fantasía`,ejemplaresTotales:5},{id:3,titulo:`El nombre del viento`,autor:`Patrick Rothfuss`,isbn:`9788401337208`,genero:`Fantasía`,ejemplaresTotales:3},{id:4,titulo:`La historia interminable`,autor:`Michael Ende`,isbn:`9788420425184`,genero:`Fantasía`,ejemplaresTotales:2},{id:5,titulo:`El último deseo`,autor:`Andrzej Sapkowski`,isbn:`9788498891041`,genero:`Fantasía`,ejemplaresTotales:3},{id:6,titulo:`Dune`,autor:`Frank Herbert`,isbn:`9780441172719`,genero:`Ciencia ficción`,ejemplaresTotales:4},{id:7,titulo:`Fundación`,autor:`Isaac Asimov`,isbn:`9780553293357`,genero:`Ciencia ficción`,ejemplaresTotales:3},{id:8,titulo:`1984`,autor:`George Orwell`,isbn:`9780451524935`,genero:`Ciencia ficción`,ejemplaresTotales:5},{id:9,titulo:`Fahrenheit 451`,autor:`Ray Bradbury`,isbn:`9781451673319`,genero:`Ciencia ficción`,ejemplaresTotales:2},{id:10,titulo:`Un mundo feliz`,autor:`Aldous Huxley`,isbn:`9780060850524`,genero:`Ciencia ficción`,ejemplaresTotales:3},{id:11,titulo:`Asesinato en el Orient Express`,autor:`Agatha Christie`,isbn:`9780062073501`,genero:`Misterio`,ejemplaresTotales:4},{id:12,titulo:`Estudio en escarlata`,autor:`Arthur Conan Doyle`,isbn:`9780140439083`,genero:`Misterio`,ejemplaresTotales:3},{id:13,titulo:`El código Da Vinci`,autor:`Dan Brown`,isbn:`9780307474278`,genero:`Misterio`,ejemplaresTotales:4},{id:14,titulo:`La chica del tren`,autor:`Paula Hawkins`,isbn:`9781594634024`,genero:`Misterio`,ejemplaresTotales:2},{id:15,titulo:`El nombre de la rosa`,autor:`Umberto Eco`,isbn:`9780156001311`,genero:`Misterio`,ejemplaresTotales:3},{id:16,titulo:`Orgullo y prejuicio`,autor:`Jane Austen`,isbn:`9780141439518`,genero:`Romance`,ejemplaresTotales:4},{id:17,titulo:`Jane Eyre`,autor:`Charlotte Brontë`,isbn:`9780141441146`,genero:`Romance`,ejemplaresTotales:3},{id:18,titulo:`Cumbres borrascosas`,autor:`Emily Brontë`,isbn:`9780141439556`,genero:`Romance`,ejemplaresTotales:3},{id:19,titulo:`Yo antes de ti`,autor:`Jojo Moyes`,isbn:`9780143124542`,genero:`Romance`,ejemplaresTotales:2},{id:20,titulo:`El amor en los tiempos del cólera`,autor:`Gabriel García Márquez`,isbn:`9780307389732`,genero:`Romance`,ejemplaresTotales:4},{id:21,titulo:`Don Quijote de la Mancha`,autor:`Miguel de Cervantes`,isbn:`9788420412146`,genero:`Literatura clásica`,ejemplaresTotales:5},{id:22,titulo:`Cien años de soledad`,autor:`Gabriel García Márquez`,isbn:`9780307474728`,genero:`Literatura clásica`,ejemplaresTotales:4},{id:23,titulo:`El principito`,autor:`Antoine de Saint-Exupéry`,isbn:`9780156012195`,genero:`Literatura clásica`,ejemplaresTotales:5},{id:24,titulo:`Crimen y castigo`,autor:`Fiódor Dostoyevski`,isbn:`9780140449136`,genero:`Literatura clásica`,ejemplaresTotales:3},{id:25,titulo:`La metamorfosis`,autor:`Franz Kafka`,isbn:`9780553213690`,genero:`Literatura clásica`,ejemplaresTotales:2}],G=[{id:1,nombre:`Camila González`},{id:2,nombre:`Matías Rodríguez`},{id:3,nombre:`Valentina Muñoz`},{id:4,nombre:`Sebastián Rojas`},{id:5,nombre:`Fernanda Silva`},{id:6,nombre:`Diego Morales`},{id:7,nombre:`Catalina Pérez`},{id:8,nombre:`Nicolás Contreras`},{id:9,nombre:`Isidora Torres`},{id:10,nombre:`Javier Soto`}],K=[{id:1,usuarioId:1,libroId:1,fechaPrestamo:`2026-12-01`,fechaDevolucion:`2026-12-22`,estado:`activo`},{id:2,usuarioId:1,libroId:6,fechaPrestamo:`2026-12-03`,fechaDevolucion:`2026-12-24`,estado:`activo`},{id:3,usuarioId:2,libroId:1,fechaPrestamo:`2026-12-02`,fechaDevolucion:`2026-12-23`,estado:`activo`},{id:4,usuarioId:2,libroId:11,fechaPrestamo:`2026-12-04`,fechaDevolucion:`2026-12-25`,estado:`activo`},{id:5,usuarioId:3,libroId:4,fechaPrestamo:`2026-12-05`,fechaDevolucion:`2026-12-26`,estado:`activo`},{id:6,usuarioId:4,libroId:4,fechaPrestamo:`2026-12-06`,fechaDevolucion:`2026-12-27`,estado:`activo`},{id:7,usuarioId:3,libroId:16,fechaPrestamo:`2026-12-07`,fechaDevolucion:`2026-12-28`,estado:`activo`},{id:8,usuarioId:4,libroId:8,fechaPrestamo:`2026-12-08`,fechaDevolucion:`2026-12-29`,estado:`activo`},{id:9,usuarioId:5,libroId:9,fechaPrestamo:`2026-12-09`,fechaDevolucion:`2026-12-30`,estado:`activo`},{id:10,usuarioId:6,libroId:9,fechaPrestamo:`2026-12-10`,fechaDevolucion:`2026-12-31`,estado:`activo`},{id:11,usuarioId:5,libroId:22,fechaPrestamo:`2026-12-11`,fechaDevolucion:`2027-01-01`,estado:`activo`},{id:12,usuarioId:6,libroId:23,fechaPrestamo:`2026-12-12`,fechaDevolucion:`2027-01-02`,estado:`activo`},{id:13,usuarioId:7,libroId:14,fechaPrestamo:`2026-12-13`,fechaDevolucion:`2027-01-03`,estado:`activo`},{id:14,usuarioId:8,libroId:14,fechaPrestamo:`2026-12-14`,fechaDevolucion:`2027-01-04`,estado:`activo`},{id:15,usuarioId:7,libroId:19,fechaPrestamo:`2026-12-15`,fechaDevolucion:`2027-01-05`,estado:`activo`},{id:16,usuarioId:8,libroId:20,fechaPrestamo:`2026-12-16`,fechaDevolucion:`2027-01-06`,estado:`activo`},{id:17,usuarioId:1,libroId:2,fechaPrestamo:`2026-11-01`,fechaDevolucion:`2026-11-22`,estado:`devuelto`},{id:18,usuarioId:3,libroId:7,fechaPrestamo:`2026-11-03`,fechaDevolucion:`2026-11-24`,estado:`devuelto`},{id:19,usuarioId:5,libroId:17,fechaPrestamo:`2026-11-05`,fechaDevolucion:`2026-11-26`,estado:`devuelto`},{id:20,usuarioId:9,libroId:24,fechaPrestamo:`2026-11-07`,fechaDevolucion:`2026-11-28`,estado:`devuelto`}];function q(){return K.filter(e=>e.estado===`activo`)}function on(e){let t=W.find(t=>t.id===e.libroId),n=G.find(t=>t.id===e.usuarioId);return{...e,libro:t,usuario:n}}function sn(e){let t=q().filter(t=>t.libroId===e.id),n=t.length,r=e.ejemplaresTotales-n,i=t.map(e=>({...G.find(t=>t.id===e.usuarioId),fechaPrestamo:e.fechaPrestamo,fechaDevolucion:e.fechaDevolucion}));return{...e,ejemplaresPrestados:n,ejemplaresDisponibles:r,usuariosPrestatarios:i}}function cn(e){let t=q().filter(t=>t.usuarioId===e.id).map(on);return{...e,cantidadPrestamosActivos:t.length,prestamosActivos:t}}function ln(){return[...new Set(W.map(e=>e.genero))].sort((e,t)=>e.localeCompare(t,`es`))}function un(e=``){return(e?W.filter(t=>t.genero===e):W).map(sn)}function dn(e){let t=W.find(t=>t.id===Number(e));return t?sn(t):null}function er(){return G.map(cn)}function tr(e){let t=G.find(t=>t.id===Number(e));return t?cn(t):null}function nr(e=``){return(e?K.filter(t=>t.estado===e):K).map(on)}function rr(){let e=un(),t=er(),n=e.reduce((e,t)=>e+t.ejemplaresTotales,0),r=e.reduce((e,t)=>e+t.ejemplaresPrestados,0),i=e.reduce((e,t)=>e+t.ejemplaresDisponibles,0),a=t.filter(e=>e.cantidadPrestamosActivos>0).length;return{totalLibros:W.length,totalGeneros:ln().length,ejemplaresTotales:n,ejemplaresPrestados:r,ejemplaresDisponibles:i,totalUsuarios:G.length,usuariosConPrestamos:a,usuariosSinPrestamos:G.length-a,prestamosActivos:q().length,prestamosDevueltos:nr(`devuelto`).length,librosSinDisponibilidad:e.filter(e=>e.ejemplaresDisponibles===0).length}}var ir=[_.get(`*/api/generos`,()=>h.json(ln())),_.get(`*/api/libros`,({request:e})=>{let t=new URL(e.url).searchParams.get(`genero`)||``;return h.json(un(t))}),_.get(`*/api/libros/:id`,({params:e})=>{let t=dn(e.id);return t?h.json(t):h.json({mensaje:`Libro no encontrado.`},{status:404})}),_.get(`*/api/usuarios`,()=>h.json(er())),_.get(`*/api/usuarios/:id`,({params:e})=>{let t=tr(e.id);return t?h.json(t):h.json({mensaje:`Usuario no encontrado.`},{status:404})}),_.get(`*/api/prestamos`,({request:e})=>{let t=new URL(e.url).searchParams.get(`estado`)||``;return h.json(nr(t))}),_.get(`*/api/resumen`,()=>h.json(rr())),g.query(`DetalleLibro`,({variables:e})=>{let t=dn(e.id);return h.json({data:{libro:t}})}),g.query(`DetalleUsuario`,({variables:e})=>{let t=tr(e.id);return h.json({data:{usuario:t}})})],ar=re(...ir),J=r();function or(){let e=i(),t=s(e=>e.tema.modo)===`oscuro`;return J.jsx(`button`,{type:`button`,"data-cy":`alternar-tema`,"aria-label":t?`Activar tema claro`:`Activar tema oscuro`,title:t?`Activar tema claro`:`Activar tema oscuro`,"aria-pressed":t,onClick:()=>e(rn()),className:`flex h-11 w-11 shrink-0 cursor-pointer
        items-center justify-center rounded-full
        border border-slate-300 bg-slate-100
        text-slate-700 transition-colors
        hover:bg-slate-200
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-emerald-600
        dark:border-slate-600 dark:bg-slate-700
        dark:text-amber-300 dark:hover:bg-slate-600`,children:t?J.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[J.jsx(`circle`,{cx:`12`,cy:`12`,r:`4`}),J.jsx(`path`,{d:`M12 2v2`}),J.jsx(`path`,{d:`M12 20v2`}),J.jsx(`path`,{d:`M2 12h2`}),J.jsx(`path`,{d:`M20 12h2`}),J.jsx(`path`,{d:`m4.93 4.93 1.42 1.42`}),J.jsx(`path`,{d:`m17.65 17.65 1.42 1.42`}),J.jsx(`path`,{d:`m4.93 19.07 1.42-1.42`}),J.jsx(`path`,{d:`m17.65 6.35 1.42-1.42`})]}):J.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:J.jsx(`path`,{d:`M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z`})})})}function Y({isActive:e}){let t=`rounded-lg px-4 py-2 text-sm font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600`;return e?`${t} bg-emerald-100 text-emerald-800
        dark:bg-emerald-950 dark:text-emerald-300`:`${t} text-slate-600 hover:bg-slate-100
        hover:text-slate-900 dark:text-slate-300
        dark:hover:bg-slate-700 dark:hover:text-white`}function sr(){return J.jsx(`header`,{className:`border-b border-slate-200 bg-white
        dark:border-slate-700 dark:bg-slate-800`,children:J.jsxs(`div`,{className:`mx-auto flex max-w-7xl flex-wrap
          items-center justify-between gap-4 px-4 py-4
          sm:px-6 lg:px-8`,children:[J.jsxs(b,{to:`/`,className:`flex items-center gap-3
            text-slate-800 no-underline
            dark:text-slate-100`,children:[J.jsx(`span`,{className:`text-3xl`,"aria-hidden":`true`,children:`📚`}),J.jsxs(`div`,{children:[J.jsx(`span`,{className:`block text-lg font-bold`,children:`Lecturas para Todos`}),J.jsx(`span`,{className:`block text-xs text-slate-500
                dark:text-slate-400`,children:`Biblioteca virtual`})]})]}),J.jsxs(`nav`,{"aria-label":`Navegación principal`,className:`order-3 flex w-full flex-wrap
            items-center justify-center gap-2
            lg:order-0 lg:w-auto`,children:[J.jsx(b,{end:!0,to:`/`,"data-cy":`nav-inicio`,className:Y,children:`Inicio`}),J.jsx(b,{to:`/libros`,"data-cy":`nav-libros`,className:Y,children:`Libros`}),J.jsx(b,{to:`/usuarios`,"data-cy":`nav-usuarios`,className:Y,children:`Usuarios`}),J.jsx(b,{to:`/prestamos`,"data-cy":`nav-prestamos`,className:Y,children:`Préstamos`})]}),J.jsx(or,{})]})})}function cr(){return J.jsx(`footer`,{className:`border-t border-slate-200 bg-white
        dark:border-slate-700 dark:bg-slate-800`,children:J.jsxs(`div`,{className:`mx-auto max-w-7xl px-4 py-6
          text-center sm:px-6 lg:px-8`,children:[J.jsx(`p`,{className:`m-0 font-semibold text-slate-700
            dark:text-slate-200`,children:`© 2026 Lecturas para Todos`}),J.jsx(`p`,{className:`mb-0 mt-2 text-sm text-slate-500
            dark:text-slate-400`,children:`Sistema de consulta bibliotecaria`})]})})}function lr(){let e=s(e=>e.tema.modo);return A.useEffect(()=>{document.documentElement.classList.toggle(`dark`,e===`oscuro`),localStorage.setItem(en,e)},[e]),null}function X({mensaje:e=`Cargando información...`}){return J.jsxs(`div`,{role:`status`,"aria-live":`polite`,"data-cy":`estado-carga`,className:`my-6 flex items-center justify-center
        gap-3 rounded-xl border border-slate-200
        bg-white px-6 py-8 text-slate-600
        dark:border-slate-700 dark:bg-slate-800
        dark:text-slate-300`,children:[J.jsx(`span`,{"aria-hidden":`true`,className:`h-6 w-6 shrink-0 animate-spin
          rounded-full border-2 border-slate-300
          border-t-emerald-700
          motion-reduce:animate-none
          dark:border-slate-600
          dark:border-t-emerald-400`}),J.jsx(`span`,{className:`font-medium`,children:e})]})}function Z({mensaje:e=`No fue posible cargar la información.`,onReintentar:t}){return J.jsxs(`div`,{role:`alert`,"data-cy":`estado-error`,className:`my-6 rounded-xl border border-red-200
        bg-red-50 p-6 text-red-800
        dark:border-red-900 dark:bg-red-950
        dark:text-red-200`,children:[J.jsxs(`div`,{className:`flex items-start gap-3`,children:[J.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,className:`mt-1 shrink-0`,children:[J.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),J.jsx(`path`,{d:`M12 8v4`}),J.jsx(`path`,{d:`M12 16h.01`})]}),J.jsxs(`div`,{children:[J.jsx(`p`,{className:`m-0 font-bold`,children:`No pudimos completar la consulta`}),J.jsx(`p`,{className:`mb-0 mt-2 text-sm`,children:e})]})]}),t&&J.jsx(`button`,{type:`button`,"data-cy":`reintentar`,onClick:t,className:`mt-4 cursor-pointer rounded-lg
            border border-red-700 bg-transparent
            px-4 py-2 font-semibold text-red-800
            hover:bg-red-100
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-red-700
            dark:border-red-400 dark:text-red-200
            dark:hover:bg-red-900
            dark:focus-visible:outline-red-400`,children:`Reintentar`})]})}function Q({titulo:e=`No se encontraron resultados`,mensaje:t=`No existe información para mostrar.`}){return J.jsxs(`div`,{role:`status`,"data-cy":`estado-vacio`,className:`my-6 rounded-xl border border-dashed
        border-slate-300 bg-white p-8 text-center
        dark:border-slate-600 dark:bg-slate-800`,children:[J.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`48`,height:`48`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,className:`mx-auto text-slate-400
          dark:text-slate-500`,children:[J.jsx(`circle`,{cx:`11`,cy:`11`,r:`7`}),J.jsx(`path`,{d:`m20 20-4-4`}),J.jsx(`path`,{d:`M8 11h6`})]}),J.jsx(`p`,{className:`mb-0 mt-4 text-lg font-semibold
          text-slate-700 dark:text-slate-200`,children:e}),J.jsx(`p`,{className:`mb-0 mt-2 text-sm text-slate-500
          dark:text-slate-400`,children:t})]})}function $({titulo:e,valor:t,descripcion:n,icono:r}){return J.jsxs(`article`,{"data-cy":`tarjeta-indicador`,className:`rounded-xl border border-slate-200
        bg-white p-5 shadow-sm
        dark:border-slate-700 dark:bg-slate-800`,children:[J.jsxs(`div`,{className:`flex items-center gap-3`,children:[J.jsx(`span`,{"aria-hidden":`true`,className:`flex h-12 w-12 shrink-0
            items-center justify-center rounded-xl
            bg-emerald-100 text-2xl
            dark:bg-emerald-950`,children:r}),J.jsx(`h3`,{className:`m-0 text-sm font-semibold
            text-slate-600 dark:text-slate-300`,children:e})]}),J.jsx(`p`,{"data-cy":`valor-indicador`,className:`mb-0 mt-4 text-3xl font-bold
          text-slate-800 dark:text-slate-100`,children:t}),J.jsx(`p`,{className:`mb-0 mt-2 text-sm text-slate-500
          dark:text-slate-400`,children:n})]})}function ur(){let e=i(),{datos:t,cargando:n,error:r}=s(e=>e.biblioteca.resumen),[a,o]=A.useState(0);return A.useEffect(()=>{let t=e(B());return()=>{t.abort()}},[e,a]),J.jsxs(`section`,{children:[J.jsx(`h1`,{className:`text-3xl font-bold sm:text-4xl`,children:`Lecturas para Todos`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Sistema de consulta bibliotecaria`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Consulta nuestro catálogo de libros, conoce su disponibilidad y revisa los préstamos bibliotecarios.`}),J.jsxs(`div`,{className:`mt-6 flex flex-wrap gap-4`,children:[J.jsx(y,{to:`/libros`,"data-cy":`explorar-libros`,className:`rounded-lg bg-emerald-700 px-5 py-3
            font-semibold text-white no-underline
            hover:bg-emerald-800`,children:`Explorar catálogo`}),J.jsx(y,{to:`/usuarios`,"data-cy":`consultar-usuarios`,className:`rounded-lg border border-emerald-700
            px-5 py-3 font-semibold text-emerald-700
            no-underline hover:bg-emerald-50
            dark:border-emerald-400 dark:text-emerald-400
            dark:hover:bg-slate-800`,children:`Consultar usuarios`})]}),J.jsxs(`section`,{"aria-labelledby":`titulo-indicadores`,className:`mt-12`,children:[J.jsx(`h2`,{id:`titulo-indicadores`,className:`text-2xl font-bold`,children:`Nuestra biblioteca en cifras`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Conoce la disponibilidad de nuestra colección y la actividad de los usuarios.`}),n&&J.jsx(X,{mensaje:`Consultando indicadores bibliotecarios...`}),!n&&r&&J.jsx(Z,{mensaje:r,onReintentar:function(){N(),o(e=>e+1)}}),!n&&!r&&!t&&J.jsx(Q,{titulo:`Indicadores no disponibles`,mensaje:`No hay información bibliotecaria para mostrar.`}),!n&&!r&&t&&J.jsxs(`div`,{"data-cy":`indicadores-biblioteca`,className:`mt-6 grid grid-cols-1 gap-5
              sm:grid-cols-2 lg:grid-cols-3
              xl:grid-cols-4`,children:[J.jsx($,{titulo:`Títulos en catálogo`,valor:t.totalLibros,descripcion:`Libros diferentes en nuestra colección.`,icono:`📚`}),J.jsx($,{titulo:`Géneros literarios`,valor:t.totalGeneros,descripcion:`Categorías disponibles para explorar.`,icono:`📖`}),J.jsx($,{titulo:`Ejemplares totales`,valor:t.ejemplaresTotales,descripcion:`Total de ejemplares de la biblioteca.`,icono:`📦`}),J.jsx($,{titulo:`Ejemplares disponibles`,valor:t.ejemplaresDisponibles,descripcion:`Ejemplares disponibles para préstamo.`,icono:`✅`}),J.jsx($,{titulo:`Ejemplares prestados`,valor:t.ejemplaresPrestados,descripcion:`Ejemplares actualmente en préstamo.`,icono:`📕`}),J.jsx($,{titulo:`Usuarios registrados`,valor:t.totalUsuarios,descripcion:`Personas registradas en la biblioteca.`,icono:`👥`}),J.jsx($,{titulo:`Usuarios con préstamos`,valor:t.usuariosConPrestamos,descripcion:`Usuarios con préstamos activos.`,icono:`👤`}),J.jsx($,{titulo:`Títulos sin disponibilidad`,valor:t.librosSinDisponibilidad,descripcion:`Libros con todos sus ejemplares prestados.`,icono:`⏳`})]})]})]})}function dr({libro:e}){let t=e.ejemplaresDisponibles>0;return J.jsxs(`article`,{"data-cy":`tarjeta-libro`,className:`flex h-full flex-col rounded-xl
        border border-slate-200 bg-white p-5 shadow-sm
        dark:border-slate-700 dark:bg-slate-800`,children:[J.jsxs(`div`,{className:`flex flex-wrap items-center
        justify-between gap-2`,children:[J.jsx(`span`,{className:`rounded-full bg-emerald-100
            px-3 py-1 text-xs font-semibold
            text-emerald-800 dark:bg-emerald-950
            dark:text-emerald-300`,children:e.genero}),J.jsx(`span`,{"data-cy":`disponibilidad-libro`,className:`rounded-full px-3 py-1
            text-xs font-semibold ${t?`bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`:`bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`}`,children:t?`Disponible`:`Sin disponibilidad`})]}),J.jsx(`h2`,{"data-cy":`titulo-libro`,className:`mb-0 mt-5 text-xl font-bold
          text-slate-800 dark:text-slate-100`,children:e.titulo}),J.jsx(`p`,{className:`mb-0 mt-2 text-sm
          text-slate-600 dark:text-slate-300`,children:e.autor}),J.jsxs(`p`,{className:`mb-0 mt-2 text-xs
          text-slate-500 dark:text-slate-400`,children:[`ISBN: `,e.isbn]}),J.jsxs(`dl`,{className:`my-5 grid grid-cols-3 gap-2
          rounded-lg bg-slate-50 p-3 text-center
          dark:bg-slate-900`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs text-slate-600
            dark:text-slate-400`,children:`Total`}),J.jsx(`dd`,{"data-cy":`ejemplares-totales`,className:`m-0 mt-1 text-xl font-bold`,children:e.ejemplaresTotales})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs text-slate-600
            dark:text-slate-400`,children:`Prestados`}),J.jsx(`dd`,{"data-cy":`ejemplares-prestados`,className:`m-0 mt-1 text-xl font-bold
              text-amber-700 dark:text-amber-400`,children:e.ejemplaresPrestados})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs text-slate-600
            dark:text-slate-400`,children:`Disponibles`}),J.jsx(`dd`,{"data-cy":`ejemplares-disponibles`,className:`m-0 mt-1 text-xl font-bold
              text-emerald-700 dark:text-emerald-400`,children:e.ejemplaresDisponibles})]})]}),J.jsxs(`section`,{"aria-label":`Usuarios prestatarios`,className:`mb-5`,children:[J.jsx(`h3`,{className:`m-0 text-sm font-semibold
            text-slate-700 dark:text-slate-200`,children:`Usuarios prestatarios`}),e.usuariosPrestatarios.length===0?J.jsx(`p`,{className:`mb-0 mt-2 text-sm
              text-slate-500 dark:text-slate-400`,children:`Sin préstamos activos.`}):J.jsx(`ul`,{"data-cy":`usuarios-prestatarios`,className:`mb-0 mt-2 space-y-1
              pl-5 text-sm text-slate-600
              dark:text-slate-300`,children:e.usuariosPrestatarios.map((e,t)=>J.jsx(`li`,{children:J.jsx(y,{to:`/usuarios/${e.id}`,className:`text-emerald-700
                      hover:underline
                      dark:text-emerald-400`,children:e.nombre})},`${e.id}-${t}`))})]}),J.jsx(y,{to:`/libros/${e.id}`,"data-cy":`ver-detalle-libro`,"aria-label":`Ver detalle de ${e.titulo}`,className:`mt-auto block rounded-lg
          bg-emerald-700 px-4 py-3 text-center
          text-sm font-semibold text-white
          no-underline hover:bg-emerald-800
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-emerald-600`,children:`Ver detalle`})]})}function ei(){let e=i(),t=s(e=>e.biblioteca.generos),n=s(e=>e.biblioteca.libros),{genero:r,busquedaLibros:a}=s(e=>e.filtros),[o,c]=A.useState(0),[l,u]=A.useState(0);A.useEffect(()=>{let t=e(I());return()=>{t.abort()}},[e,o]),A.useEffect(()=>{let t=e(L(r));return()=>{t.abort()}},[e,r,l]);let d=a.trim().toLowerCase(),f=n.datos.filter(e=>e.titulo.toLowerCase().includes(d)||e.autor.toLowerCase().includes(d));return J.jsxs(`section`,{children:[J.jsx(`h1`,{className:`text-3xl font-bold sm:text-4xl`,children:`Catálogo de libros`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Explora los libros de nuestra biblioteca y consulta su disponibilidad según el género literario.`}),J.jsxs(`div`,{className:`mt-6 grid grid-cols-1 gap-5
          rounded-xl border border-slate-200
          bg-white p-5 sm:grid-cols-2
          dark:border-slate-700 dark:bg-slate-800`,children:[J.jsxs(`div`,{children:[J.jsx(`label`,{htmlFor:`buscar-libro`,className:`mb-2 block text-sm font-semibold`,children:`Buscar libro`}),J.jsx(`input`,{id:`buscar-libro`,name:`busqueda`,type:`search`,"data-cy":`buscar-libro`,value:a,onChange:t=>e(st(t.target.value)),placeholder:`Buscar por título o autor`,className:`w-full rounded-lg
              border border-slate-300 bg-white
              px-4 py-3 text-sm text-slate-800
              focus-visible:outline-2
              focus-visible:outline-emerald-600
              dark:border-slate-600 dark:bg-slate-900
              dark:text-slate-100`})]}),J.jsxs(`div`,{children:[J.jsx(`label`,{htmlFor:`genero-libro`,className:`mb-2 block text-sm font-semibold`,children:`Género literario`}),J.jsxs(`select`,{id:`genero-libro`,name:`genero`,"data-cy":`filtro-genero`,value:r,disabled:t.cargando||!!t.error,onChange:t=>e(ot(t.target.value)),className:`w-full rounded-lg
              border border-slate-300 bg-white
              px-4 py-3 text-sm text-slate-800
              focus-visible:outline-2
              focus-visible:outline-emerald-600
              disabled:cursor-not-allowed
              disabled:opacity-60
              dark:border-slate-600 dark:bg-slate-900
              dark:text-slate-100`,children:[J.jsx(`option`,{value:``,children:`Todos los géneros`}),t.datos.map(e=>J.jsx(`option`,{value:e,children:e},e))]})]})]}),t.cargando&&J.jsx(X,{mensaje:`Consultando géneros literarios...`}),!t.cargando&&t.error&&J.jsx(Z,{mensaje:`No fue posible consultar los géneros: ${t.error}`,onReintentar:function(){N(),c(e=>e+1)}}),n.cargando?J.jsx(X,{mensaje:`Consultando catálogo de libros...`}):n.error?J.jsx(Z,{mensaje:n.error,onReintentar:function(){N(),u(e=>e+1)}}):J.jsxs(J.Fragment,{children:[J.jsxs(`p`,{"aria-live":`polite`,"data-cy":`cantidad-libros`,className:`mb-0 mt-6 text-sm font-medium
              text-slate-600 dark:text-slate-300`,children:[f.length,` `,f.length===1?`libro encontrado`:`libros encontrados`]}),f.length===0?J.jsx(Q,{titulo:`No se encontraron libros`,mensaje:`Modifica la búsqueda o selecciona otro género literario.`}):J.jsx(`div`,{"data-cy":`catalogo-libros`,className:`mt-5 grid grid-cols-1
                gap-5 sm:grid-cols-2
                lg:grid-cols-3`,children:f.map(e=>J.jsx(dr,{libro:e},e.id))})]})]})}var ti=O`
  query DetalleLibro($id: Int!) {
    libro(id: $id) {
      id
      titulo
      autor
      isbn
      genero
      ejemplaresTotales
      ejemplaresPrestados
      ejemplaresDisponibles
      usuariosPrestatarios {
        id
        nombre
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`,ni=O`
  query DetalleUsuario($id: Int!) {
    usuario(id: $id) {
      id
      nombre
      cantidadPrestamosActivos
      prestamosActivos {
        id
        usuarioId
        libroId
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
          genero
          ejemplaresTotales
        }
        usuario {
          id
          nombre
        }
      }
    }
  }
`;function ri(){let{id:e}=ae(),t=Number(e),n=Number.isInteger(t)&&t>0&&t<=0x7fffffff,{data:r,loading:i,error:a,refetch:o}=m(ti,{variables:{id:t},skip:!n}),s=r?.libro;return J.jsxs(`section`,{children:[J.jsx(y,{to:`/libros`,"data-cy":`volver-libros`,className:`font-semibold text-emerald-700
          dark:text-emerald-400`,children:`← Volver al catálogo`}),J.jsx(`h1`,{className:`mt-6 text-3xl font-bold sm:text-4xl`,children:`Detalle del libro`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Consulta la información bibliográfica, disponibilidad y préstamos activos de este título.`}),n?i?J.jsx(X,{mensaje:`Consultando detalle del libro...`}):a?J.jsx(Z,{mensaje:`No fue posible cargar el detalle del libro.`,onReintentar:function(){o().catch(()=>{})}}):s?J.jsxs(`div`,{"data-cy":`detalle-libro`,className:`mt-6 space-y-6`,children:[J.jsxs(`section`,{"aria-labelledby":`titulo-detalle-libro`,className:`rounded-xl border border-slate-200
              bg-white p-6 shadow-sm
              dark:border-slate-700 dark:bg-slate-800`,children:[J.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[J.jsx(`span`,{className:`rounded-full bg-emerald-100
                  px-3 py-1 text-xs font-semibold
                  text-emerald-800 dark:bg-emerald-950
                  dark:text-emerald-300`,children:s.genero}),J.jsx(`span`,{"data-cy":`disponibilidad-detalle-libro`,className:`rounded-full px-3 py-1
                  text-xs font-semibold ${s.ejemplaresDisponibles>0?`bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`:`bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`}`,children:s.ejemplaresDisponibles>0?`Disponible`:`Sin disponibilidad`})]}),J.jsx(`h2`,{id:`titulo-detalle-libro`,"data-cy":`titulo-detalle-libro`,className:`mb-0 mt-5 text-2xl font-bold
                sm:text-3xl`,children:s.titulo}),J.jsxs(`dl`,{className:`mb-0 mt-5 grid grid-cols-1
              gap-4 sm:grid-cols-2`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-sm text-slate-500
                  dark:text-slate-400`,children:`Autor`}),J.jsx(`dd`,{"data-cy":`autor-detalle-libro`,className:`m-0 mt-1 font-semibold`,children:s.autor})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-sm text-slate-500
                  dark:text-slate-400`,children:`ISBN`}),J.jsx(`dd`,{"data-cy":`isbn-detalle-libro`,className:`m-0 mt-1 break-all font-semibold`,children:s.isbn})]})]})]}),J.jsxs(`section`,{"aria-labelledby":`titulo-disponibilidad`,children:[J.jsx(`h2`,{id:`titulo-disponibilidad`,className:`text-2xl font-bold`,children:`Disponibilidad de ejemplares`}),J.jsxs(`div`,{"data-cy":`indicadores-detalle-libro`,className:`grid grid-cols-1 gap-5
                sm:grid-cols-3`,children:[J.jsx($,{titulo:`Ejemplares totales`,valor:s.ejemplaresTotales,descripcion:`Ejemplares registrados en la biblioteca.`,icono:`📚`}),J.jsx($,{titulo:`Ejemplares prestados`,valor:s.ejemplaresPrestados,descripcion:`Ejemplares con préstamos activos.`,icono:`📖`}),J.jsx($,{titulo:`Ejemplares disponibles`,valor:s.ejemplaresDisponibles,descripcion:`Ejemplares disponibles para préstamo.`,icono:`✅`})]})]}),J.jsxs(`section`,{"aria-labelledby":`titulo-prestatarios`,className:`rounded-xl border border-slate-200
              bg-white p-6 shadow-sm
              dark:border-slate-700 dark:bg-slate-800`,children:[J.jsx(`h2`,{id:`titulo-prestatarios`,className:`m-0 text-2xl font-bold`,children:`Usuarios prestatarios`}),J.jsx(`p`,{className:`text-sm text-slate-600
              dark:text-slate-300`,children:`Usuarios que actualmente tienen un ejemplar de este libro en préstamo.`}),s.usuariosPrestatarios.length===0?J.jsx(Q,{titulo:`Sin préstamos activos`,mensaje:`Actualmente ningún usuario tiene este libro en préstamo.`}):J.jsx(`ul`,{"data-cy":`prestatarios-detalle-libro`,className:`mb-0 mt-5 list-none space-y-4 p-0`,children:s.usuariosPrestatarios.map((e,t)=>J.jsxs(`li`,{"data-cy":`prestatario-detalle-libro`,className:`grid grid-cols-1 gap-4
                        rounded-lg border border-slate-200
                        bg-slate-50 p-4 sm:grid-cols-3
                        dark:border-slate-700
                        dark:bg-slate-900`,children:[J.jsxs(`div`,{children:[J.jsx(`p`,{className:`m-0 text-xs
                          text-slate-500 dark:text-slate-400`,children:`Usuario`}),J.jsx(y,{to:`/usuarios/${e.id}`,"data-cy":`ver-usuario-prestatario`,className:`mt-1 inline-block
                            font-semibold text-emerald-700
                            dark:text-emerald-400`,children:e.nombre})]}),J.jsxs(`div`,{children:[J.jsx(`p`,{className:`m-0 text-xs
                          text-slate-500 dark:text-slate-400`,children:`Fecha de préstamo`}),J.jsx(`time`,{dateTime:e.fechaPrestamo,"data-cy":`fecha-prestamo`,className:`mt-1 block font-semibold`,children:e.fechaPrestamo.split(`-`).reverse().join(`/`)})]}),J.jsxs(`div`,{children:[J.jsx(`p`,{className:`m-0 text-xs
                          text-slate-500 dark:text-slate-400`,children:`Fecha de devolución`}),J.jsx(`time`,{dateTime:e.fechaDevolucion,"data-cy":`fecha-devolucion`,className:`mt-1 block font-semibold`,children:e.fechaDevolucion.split(`-`).reverse().join(`/`)})]})]},`${e.id}-${t}`))})]})]}):J.jsx(Q,{titulo:`Libro no encontrado`,mensaje:`El libro solicitado no existe en nuestro catálogo.`}):J.jsx(Q,{titulo:`Libro no encontrado`,mensaje:`El identificador del libro no es válido.`})]})}function ii({usuario:e}){let t=e.cantidadPrestamosActivos>0;return J.jsxs(`article`,{"data-cy":`tarjeta-usuario`,className:`flex h-full min-w-0 flex-col rounded-xl
        border border-slate-200 bg-white p-5 shadow-sm
        dark:border-slate-700 dark:bg-slate-800`,children:[J.jsxs(`div`,{className:`flex flex-wrap items-center
        justify-between gap-2`,children:[J.jsx(`span`,{className:`rounded-full bg-emerald-100
            px-3 py-1 text-xs font-semibold
            text-emerald-800 dark:bg-emerald-950
            dark:text-emerald-300`,children:`Usuario registrado`}),J.jsx(`span`,{"data-cy":`estado-usuario`,className:`rounded-full px-3 py-1
            text-xs font-semibold ${t?`bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`:`bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`}`,children:t?`Con préstamos activos`:`Sin préstamos activos`})]}),J.jsx(`h2`,{"data-cy":`nombre-usuario`,className:`mb-0 mt-5 text-xl font-bold
          text-slate-800 dark:text-slate-100`,children:e.nombre}),J.jsx(`dl`,{className:`my-5 rounded-lg bg-slate-50
          p-4 dark:bg-slate-900`,children:J.jsxs(`div`,{className:`flex items-center
          justify-between gap-3`,children:[J.jsx(`dt`,{className:`text-sm font-semibold
              text-slate-600 dark:text-slate-300`,children:`Préstamos activos`}),J.jsx(`dd`,{"data-cy":`cantidad-prestamos-usuario`,className:`m-0 text-2xl font-bold
              text-emerald-700 dark:text-emerald-400`,children:e.cantidadPrestamosActivos})]})}),J.jsxs(`section`,{"aria-label":`Libros en préstamo`,className:`mb-5`,children:[J.jsx(`h3`,{className:`m-0 text-sm font-semibold
            text-slate-700 dark:text-slate-200`,children:`Libros en préstamo`}),e.prestamosActivos.length===0?J.jsx(`p`,{className:`mb-0 mt-3 text-sm
              text-slate-500 dark:text-slate-400`,children:`Este usuario no tiene préstamos activos.`}):J.jsx(`div`,{"data-cy":`prestamos-usuario`,className:`mt-3 space-y-3`,children:e.prestamosActivos.map(e=>J.jsxs(`div`,{"data-cy":`prestamo-usuario`,className:`rounded-lg border
                  border-slate-200 bg-slate-50 p-4
                  dark:border-slate-700 dark:bg-slate-900`,children:[J.jsx(y,{to:`/libros/${e.libro.id}`,"data-cy":`libro-prestado-usuario`,className:`font-semibold
                    text-emerald-700 hover:underline
                    dark:text-emerald-400`,children:e.libro.titulo}),J.jsx(`p`,{className:`mb-0 mt-2 text-sm
                    text-slate-600 dark:text-slate-300`,children:e.libro.autor}),J.jsxs(`p`,{className:`mb-0 mt-2 text-xs
                    text-slate-500 dark:text-slate-400`,children:[`ISBN: `,e.libro.isbn]}),J.jsxs(`dl`,{className:`mb-0 mt-4 grid
                    grid-cols-1 gap-3 sm:grid-cols-2`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs text-slate-500
                        dark:text-slate-400`,children:`Fecha de préstamo`}),J.jsx(`dd`,{"data-cy":`fecha-prestamo-usuario`,className:`m-0 mt-1 text-sm
                        font-semibold`,children:e.fechaPrestamo.split(`-`).reverse().join(`/`)})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs text-slate-500
                        dark:text-slate-400`,children:`Fecha de devolución`}),J.jsx(`dd`,{"data-cy":`fecha-devolucion-usuario`,className:`m-0 mt-1 text-sm
                        font-semibold`,children:e.fechaDevolucion.split(`-`).reverse().join(`/`)})]})]})]},e.id))})]}),J.jsx(y,{to:`/usuarios/${e.id}`,"data-cy":`ver-detalle-usuario`,"aria-label":`Ver detalle de ${e.nombre}`,className:`mt-auto block rounded-lg
          bg-emerald-700 px-4 py-3 text-center
          text-sm font-semibold text-white
          no-underline hover:bg-emerald-800
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-emerald-600`,children:`Ver detalle`})]})}function ai(){let e=i(),t=s(e=>e.biblioteca.usuarios),n=s(e=>e.filtros.busquedaUsuarios),[r,a]=A.useState(0);A.useEffect(()=>{let t=e(R());return()=>{t.abort()}},[e,r]);let o=n.trim().toLowerCase(),c=t.datos.filter(e=>e.nombre.toLowerCase().includes(o));return J.jsxs(`section`,{children:[J.jsx(`h1`,{className:`text-3xl font-bold sm:text-4xl`,children:`Usuarios de la biblioteca`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Consulta los usuarios registrados y los libros que mantienen actualmente en préstamo.`}),J.jsxs(`div`,{className:`mt-6 rounded-xl border
          border-slate-200 bg-white p-5
          dark:border-slate-700 dark:bg-slate-800`,children:[J.jsx(`label`,{htmlFor:`buscar-usuario`,className:`mb-2 block text-sm font-semibold`,children:`Buscar usuario`}),J.jsx(`input`,{id:`buscar-usuario`,name:`busqueda`,type:`search`,"data-cy":`buscar-usuario`,value:n,onChange:t=>e(ct(t.target.value)),placeholder:`Buscar por nombre`,className:`w-full rounded-lg
            border border-slate-300 bg-white
            px-4 py-3 text-sm text-slate-800
            focus-visible:outline-2
            focus-visible:outline-emerald-600
            dark:border-slate-600 dark:bg-slate-900
            dark:text-slate-100`})]}),t.cargando?J.jsx(X,{mensaje:`Consultando usuarios de la biblioteca...`}):t.error?J.jsx(Z,{mensaje:t.error,onReintentar:function(){N(),a(e=>e+1)}}):J.jsxs(J.Fragment,{children:[J.jsxs(`p`,{"aria-live":`polite`,"data-cy":`cantidad-usuarios`,className:`mb-0 mt-6 text-sm font-medium
              text-slate-600 dark:text-slate-300`,children:[c.length,` `,c.length===1?`usuario encontrado`:`usuarios encontrados`]}),c.length===0?J.jsx(Q,{titulo:`No se encontraron usuarios`,mensaje:`Modifica la búsqueda para encontrar un usuario registrado.`}):J.jsx(`div`,{"data-cy":`catalogo-usuarios`,className:`mt-5 grid grid-cols-1
                gap-5 lg:grid-cols-2`,children:c.map(e=>J.jsx(ii,{usuario:e},e.id))})]})]})}function oi(){let{id:e}=ae(),t=Number(e),n=Number.isInteger(t)&&t>0&&t<=0x7fffffff,{data:r,loading:i,error:a,refetch:o}=m(ni,{variables:{id:t},skip:!n}),s=r?.usuario;return J.jsxs(`section`,{children:[J.jsx(y,{to:`/usuarios`,"data-cy":`volver-usuarios`,className:`font-semibold text-emerald-700
          dark:text-emerald-400`,children:`← Volver a usuarios`}),J.jsx(`h1`,{className:`mt-6 text-3xl font-bold sm:text-4xl`,children:`Detalle del usuario`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Consulta la información del usuario y los libros que mantiene actualmente en préstamo.`}),n?i?J.jsx(X,{mensaje:`Consultando detalle del usuario...`}):a?J.jsx(Z,{mensaje:`No fue posible cargar el detalle del usuario.`,onReintentar:function(){o().catch(()=>{})}}):s?J.jsxs(`div`,{"data-cy":`detalle-usuario`,className:`mt-6 space-y-6`,children:[J.jsxs(`section`,{"aria-labelledby":`nombre-detalle-usuario`,className:`rounded-xl border border-slate-200
              bg-white p-6 shadow-sm
              dark:border-slate-700 dark:bg-slate-800`,children:[J.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[J.jsx(`span`,{className:`rounded-full bg-emerald-100
                  px-3 py-1 text-xs font-semibold
                  text-emerald-800 dark:bg-emerald-950
                  dark:text-emerald-300`,children:`Usuario registrado`}),J.jsx(`span`,{"data-cy":`estado-detalle-usuario`,className:`rounded-full px-3 py-1
                  text-xs font-semibold ${s.cantidadPrestamosActivos>0?`bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`:`bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`}`,children:s.cantidadPrestamosActivos>0?`Con préstamos activos`:`Sin préstamos activos`})]}),J.jsx(`h2`,{id:`nombre-detalle-usuario`,"data-cy":`nombre-detalle-usuario`,className:`mb-0 mt-5 text-2xl font-bold
                sm:text-3xl`,children:s.nombre}),J.jsx(`p`,{className:`mb-0 mt-3 text-sm
              text-slate-600 dark:text-slate-300`,children:`Usuario registrado en nuestra biblioteca.`})]}),J.jsxs(`section`,{"aria-labelledby":`titulo-actividad-usuario`,children:[J.jsx(`h2`,{id:`titulo-actividad-usuario`,className:`text-2xl font-bold`,children:`Actividad bibliotecaria`}),J.jsx(`div`,{"data-cy":`indicadores-detalle-usuario`,className:`grid grid-cols-1 gap-5
                sm:grid-cols-2 lg:grid-cols-3`,children:J.jsx($,{titulo:`Préstamos activos`,valor:s.cantidadPrestamosActivos,descripcion:`Libros actualmente en préstamo.`,icono:`📖`})})]}),J.jsxs(`section`,{"aria-labelledby":`titulo-libros-prestados`,className:`rounded-xl border border-slate-200
              bg-white p-6 shadow-sm
              dark:border-slate-700 dark:bg-slate-800`,children:[J.jsx(`h2`,{id:`titulo-libros-prestados`,className:`m-0 text-2xl font-bold`,children:`Libros en préstamo`}),J.jsx(`p`,{className:`text-sm text-slate-600
              dark:text-slate-300`,children:`Consulta los libros que el usuario mantiene actualmente en préstamo y sus fechas de devolución.`}),s.prestamosActivos.length===0?J.jsx(Q,{titulo:`Sin préstamos activos`,mensaje:`Actualmente este usuario no tiene libros en préstamo.`}):J.jsx(`ul`,{"data-cy":`prestamos-detalle-usuario`,className:`mb-0 mt-5 grid list-none
                  grid-cols-1 gap-5 p-0 lg:grid-cols-2`,children:s.prestamosActivos.map(e=>J.jsxs(`li`,{"data-cy":`prestamo-detalle-usuario`,className:`flex flex-col rounded-lg
                        border border-slate-200
                        bg-slate-50 p-5
                        dark:border-slate-700
                        dark:bg-slate-900`,children:[J.jsx(`div`,{children:J.jsx(`span`,{className:`inline-block rounded-full
                            bg-emerald-100 px-3 py-1
                            text-xs font-semibold
                            text-emerald-800
                            dark:bg-emerald-950
                            dark:text-emerald-300`,children:e.libro.genero})}),J.jsx(`h3`,{"data-cy":`titulo-libro-prestado`,className:`mb-0 mt-4 text-xl font-bold`,children:e.libro.titulo}),J.jsx(`p`,{"data-cy":`autor-libro-prestado`,className:`mb-0 mt-2 text-sm
                          text-slate-600 dark:text-slate-300`,children:e.libro.autor}),J.jsxs(`p`,{"data-cy":`isbn-libro-prestado`,className:`mb-0 mt-2 break-all text-xs
                          text-slate-500 dark:text-slate-400`,children:[`ISBN: `,e.libro.isbn]}),J.jsxs(`dl`,{className:`my-5 grid grid-cols-1
                        gap-4 sm:grid-cols-2`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs
                            text-slate-500 dark:text-slate-400`,children:`Fecha de préstamo`}),J.jsx(`dd`,{className:`m-0 mt-1 font-semibold`,children:J.jsx(`time`,{dateTime:e.fechaPrestamo,"data-cy":`fecha-prestamo`,children:e.fechaPrestamo.split(`-`).reverse().join(`/`)})})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs
                            text-slate-500 dark:text-slate-400`,children:`Fecha de devolución`}),J.jsx(`dd`,{className:`m-0 mt-1 font-semibold`,children:J.jsx(`time`,{dateTime:e.fechaDevolucion,"data-cy":`fecha-devolucion`,children:e.fechaDevolucion.split(`-`).reverse().join(`/`)})})]})]}),J.jsx(y,{to:`/libros/${e.libro.id}`,"data-cy":`ver-libro-prestado`,"aria-label":`Ver detalle de ${e.libro.titulo}`,className:`mt-auto block rounded-lg
                          bg-emerald-700 px-4 py-3
                          text-center text-sm font-semibold
                          text-white no-underline
                          hover:bg-emerald-800
                          focus-visible:outline-2
                          focus-visible:outline-offset-2
                          focus-visible:outline-emerald-600`,children:`Ver detalle del libro`})]},e.id))})]})]}):J.jsx(Q,{titulo:`Usuario no encontrado`,mensaje:`El usuario solicitado no existe en nuestra biblioteca.`}):J.jsx(Q,{titulo:`Usuario no encontrado`,mensaje:`El identificador del usuario no es válido.`})]})}function si({prestamo:e}){let t=e.estado===`activo`;return J.jsxs(`article`,{"data-cy":`tarjeta-prestamo`,className:`flex h-full min-w-0 flex-col rounded-xl
        border border-slate-200 bg-white p-5 shadow-sm
        dark:border-slate-700 dark:bg-slate-800`,children:[J.jsxs(`div`,{className:`flex flex-wrap items-center
          justify-between gap-2`,children:[J.jsx(`span`,{className:`rounded-full bg-slate-100
            px-3 py-1 text-xs font-semibold
            text-slate-700 dark:bg-slate-900
            dark:text-slate-300`,children:e.libro.genero}),J.jsx(`span`,{"data-cy":`estado-prestamo`,className:`rounded-full px-3 py-1
            text-xs font-semibold ${t?`bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300`:`bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300`}`,children:t?`Activo`:`Devuelto`})]}),J.jsx(`h2`,{"data-cy":`titulo-libro-prestamo`,className:`mb-0 mt-5 text-xl font-bold
          text-slate-800 dark:text-slate-100`,children:e.libro.titulo}),J.jsx(`p`,{"data-cy":`autor-libro-prestamo`,className:`mb-0 mt-2 text-sm
          text-slate-600 dark:text-slate-300`,children:e.libro.autor}),J.jsxs(`p`,{"data-cy":`isbn-libro-prestamo`,className:`mb-0 mt-2 text-xs
          text-slate-500 dark:text-slate-400`,children:[`ISBN: `,e.libro.isbn]}),J.jsxs(`section`,{"aria-label":`Usuario prestatario`,className:`mt-5 rounded-lg bg-slate-50
          p-4 dark:bg-slate-900`,children:[J.jsx(`h3`,{className:`m-0 text-sm font-semibold
            text-slate-600 dark:text-slate-300`,children:`Usuario prestatario`}),J.jsx(y,{to:`/usuarios/${e.usuario.id}`,"data-cy":`usuario-prestamo`,className:`mt-2 block font-semibold
            text-emerald-700 hover:underline
            dark:text-emerald-400`,children:e.usuario.nombre})]}),J.jsxs(`dl`,{className:`my-5 grid grid-cols-1 gap-4
          rounded-lg border border-slate-200
          bg-slate-50 p-4 sm:grid-cols-2
          dark:border-slate-700 dark:bg-slate-900`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs text-slate-500
              dark:text-slate-400`,children:`Fecha de préstamo`}),J.jsx(`dd`,{"data-cy":`fecha-prestamo`,className:`m-0 mt-1 text-sm font-semibold`,children:J.jsx(`time`,{dateTime:e.fechaPrestamo,children:e.fechaPrestamo.split(`-`).reverse().join(`/`)})})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{className:`text-xs text-slate-500
              dark:text-slate-400`,children:`Fecha de devolución`}),J.jsx(`dd`,{"data-cy":`fecha-devolucion`,className:`m-0 mt-1 text-sm font-semibold`,children:J.jsx(`time`,{dateTime:e.fechaDevolucion,children:e.fechaDevolucion.split(`-`).reverse().join(`/`)})})]})]}),J.jsx(y,{to:`/libros/${e.libro.id}`,"data-cy":`ver-libro-prestamo`,"aria-label":`Ver detalle de ${e.libro.titulo}`,className:`mt-auto block rounded-lg
          bg-emerald-700 px-4 py-3 text-center
          text-sm font-semibold text-white
          no-underline hover:bg-emerald-800
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-emerald-600`,children:`Ver detalle del libro`})]})}function ci(){let e=i(),t=s(e=>e.biblioteca.prestamos),n=s(e=>e.filtros.estadoPrestamos),[r,a]=A.useState(0);return A.useEffect(()=>{let t=e(z(n));return()=>{t.abort()}},[e,n,r]),J.jsxs(`section`,{children:[J.jsx(`h1`,{className:`text-3xl font-bold sm:text-4xl`,children:`Préstamos bibliotecarios`}),J.jsx(`p`,{className:`text-slate-600 dark:text-slate-300`,children:`Consulta los préstamos activos y devueltos de nuestra biblioteca.`}),J.jsxs(`div`,{className:`mt-6 rounded-xl border
          border-slate-200 bg-white p-5
          dark:border-slate-700 dark:bg-slate-800`,children:[J.jsx(`label`,{htmlFor:`filtro-estado-prestamo`,className:`mb-2 block text-sm font-semibold`,children:`Estado del préstamo`}),J.jsxs(`select`,{id:`filtro-estado-prestamo`,name:`estado`,"data-cy":`filtro-estado-prestamo`,value:n,onChange:t=>e(lt(t.target.value)),className:`w-full rounded-lg
            border border-slate-300 bg-white
            px-4 py-3 text-sm text-slate-800
            focus-visible:outline-2
            focus-visible:outline-emerald-600
            dark:border-slate-600 dark:bg-slate-900
            dark:text-slate-100`,children:[J.jsx(`option`,{value:``,children:`Todos los préstamos`}),J.jsx(`option`,{value:`activo`,children:`Activos`}),J.jsx(`option`,{value:`devuelto`,children:`Devueltos`})]})]}),t.cargando?J.jsx(X,{mensaje:`Consultando préstamos bibliotecarios...`}):t.error?J.jsx(Z,{mensaje:t.error,onReintentar:function(){N(),a(e=>e+1)}}):J.jsxs(J.Fragment,{children:[J.jsxs(`p`,{"aria-live":`polite`,"data-cy":`cantidad-prestamos`,className:`mb-0 mt-6 text-sm font-medium
              text-slate-600 dark:text-slate-300`,children:[t.datos.length,` `,t.datos.length===1?`préstamo encontrado`:`préstamos encontrados`]}),t.datos.length===0?J.jsx(Q,{titulo:`No se encontraron préstamos`,mensaje:`Selecciona otro estado para consultar los préstamos de la biblioteca.`}):J.jsx(`div`,{"data-cy":`catalogo-prestamos`,className:`mt-5 grid grid-cols-1
                gap-5 lg:grid-cols-2`,children:t.datos.map(e=>J.jsx(si,{prestamo:e},e.id))})]})]})}function li(){return J.jsxs(`section`,{className:`mx-auto max-w-xl rounded-2xl
        border border-slate-200 bg-white p-8
        text-center shadow-sm sm:p-12
        dark:border-slate-700 dark:bg-slate-800`,children:[J.jsx(`span`,{className:`text-6xl`,"aria-hidden":`true`,children:`📖`}),J.jsx(`p`,{className:`mb-0 mt-4 text-6xl font-bold
          text-emerald-700 dark:text-emerald-400`,"aria-hidden":`true`,children:`404`}),J.jsx(`h1`,{className:`mt-4 text-3xl font-bold
          text-slate-800 dark:text-slate-100`,children:`404 · Página no encontrada`}),J.jsx(`p`,{className:`mt-4 text-slate-600
          dark:text-slate-300`,children:`La página que estás buscando no existe o ya no está disponible.`}),J.jsx(y,{to:`/`,"data-cy":`volver-inicio`,className:`mt-6 inline-flex items-center
          justify-center rounded-lg bg-emerald-700
          px-6 py-3 font-semibold text-white
          no-underline transition-colors
          hover:bg-emerald-800
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-emerald-600`,children:`Volver al inicio`})]})}function ui(){return J.jsxs(J.Fragment,{children:[J.jsx(lr,{}),J.jsxs(`div`,{className:`flex min-h-screen flex-col
          bg-slate-100 text-slate-800
          dark:bg-slate-950 dark:text-slate-100`,children:[J.jsx(`a`,{href:`#contenido`,className:`sr-only focus:not-sr-only
            focus:fixed focus:left-4 focus:top-4
            focus:z-50 focus:rounded-lg
            focus:bg-emerald-700 focus:px-4
            focus:py-3 focus:font-semibold
            focus:text-white`,children:`Saltar al contenido`}),J.jsx(sr,{}),J.jsx(`main`,{id:`contenido`,tabIndex:-1,className:`mx-auto w-full max-w-7xl
            flex-1 px-4 py-8 sm:px-6
            lg:px-8 lg:py-10`,children:J.jsxs(ie,{children:[J.jsx(v,{path:`/`,element:J.jsx(ur,{})}),J.jsx(v,{path:`/libros`,element:J.jsx(ei,{})}),J.jsx(v,{path:`/libros/:id`,element:J.jsx(ri,{})}),J.jsx(v,{path:`/usuarios`,element:J.jsx(ai,{})}),J.jsx(v,{path:`/usuarios/:id`,element:J.jsx(oi,{})}),J.jsx(v,{path:`/prestamos`,element:J.jsx(ci,{})}),J.jsx(v,{path:`*`,element:J.jsx(li,{})})]})}),J.jsx(cr,{})]})]})}function di(){return J.jsx(oe,{basename:`/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/`,children:J.jsx(ui,{})})}(async function(){let e=`/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/`,t=sessionStorage.getItem(`lecturas-para-todos-ruta`);t&&(sessionStorage.removeItem(`lecturas-para-todos-ruta`),history.replaceState(null,``,e+t.slice(1))),await ar.start({onUnhandledRequest:`bypass`,serviceWorker:{url:`${e}mockServiceWorker.js`,options:{scope:e}}});let n=l({reducer:{biblioteca:it,filtros:dt,tema:an},preloadedState:{tema:{modo:localStorage.getItem(`lecturas-para-todos-tema`)===`oscuro`?`oscuro`:`claro`}}}),r=new ne({link:new te({uri:new URL(`graphql`,new URL(`/Bimestre_09_DFII_EFT_S9_FranciscoHenriquez/`,window.location.origin)).href}),cache:new f});ue.createRoot(document.getElementById(`root`)).render(J.jsx(A.StrictMode,{children:J.jsx(a,{store:n,children:J.jsx(ee,{client:r,children:J.jsx(di,{})})})}))})().catch(e=>{document.getElementById(`root`).textContent=`No fue posible iniciar Lecturas para Todos: ${e.message}`});