# Arbolado porteño · Licencias y atribuciones

Sitio y materiales descargables · 28 de diciembre de 2026

## Qué podés reutilizar

Martín Oesterheld ofrece los textos, el esquema metodológico y los resultados
originales del estudio bajo [Creative Commons Atribución 4.0 Internacional](https://creativecommons.org/licenses/by/4.0/)
(CC BY 4.0), en la medida en que le corresponden los derechos. Esto incluye
las interpretaciones, los dictámenes propios y la presentación original de
los resultados. Podés compartirlos y adaptarlos, incluso con fines comerciales.
Al difundirlos, acreditá al autor, enlazá la fuente y la licencia, conservá
los avisos de atribución e indicá los cambios. Evitá sugerir que el autor
respalda tu versión.

**Cita sugerida**

Oesterheld, Martín (2026). *Arbolado porteño. El origen de los árboles de
Buenos Aires*. Facultad de Agronomía, Universidad de Buenos Aires.
[Proyecto y materiales](https://github.com/moesterheld58/arbolado-porteno). CC BY 4.0, aportes originales.

La licencia cubre los aportes propios dentro de cada archivo. Los datos,
mapas e imágenes ajenos conservan sus condiciones. Si combinás materiales,
revisá las fuentes de cada componente antes de redistribuir el conjunto.
La licencia deja intactos el dominio público, los hechos de libre uso y
las excepciones legales. El código informático queda fuera de esta licencia.

## Inventarios y ecorregiones

- Gobierno de la Ciudad de Buenos Aires, Buenos Aires Data.
  [Arbolado público lineal](https://data.buenosaires.gob.ar/dataset/arbolado-publico-lineal), relevamiento de 2017–18, y
  [Arbolado en espacios verdes](https://data.buenosaires.gob.ar/dataset/arbolado-espacios-verdes), relevamiento de 2011.
  [CC BY 2.5 Argentina](https://creativecommons.org/licenses/by/2.5/ar/). Se normalizaron nombres y se agregaron
  recuentos. Se conservaron las denominaciones originales para su revisión.
- Roeland Kindt (2024). [EcoregionsTreeFinder, versión 2024.08](https://zenodo.org/records/13166796).
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se seleccionaron taxones y cruces con superposición
  positiva. Los valores de observaciones y superposición provienen de la base.
  La evaluación de la condición nativa corresponde a este estudio.
  Método de la base en [Kindt y Pedercini (2025), Global Ecology and Biogeography, 34, e70064](https://doi.org/10.1111/geb.70064).
- E. Dinerstein y colaboradores (2017). [RESOLVE, Ecoregions 2017](https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017).
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se usaron los nombres, identificadores y límites de las
  ecorregiones para los cruces. Se excluyó roca y hielo y se simplificaron
  geometrías para la visualización.

En el mosaico, `etiquetas.csv` contiene nombres y recuentos censales.
`etf.csv` y `euc.csv` contienen campos de EcoregionsTreeFinder.
`base32.json` incorpora dictámenes y recuentos de respaldo del análisis de
veredas. Las fuentes por taxón se detallan en `referencias.csv`.

En el análisis de eucaliptos, `abundancias.csv` y `por_espacio.csv` agrupan los
inventarios. `candidatos.csv` conserva un extracto de EcoregionsTreeFinder.
`fuentes.csv` identifica las floras y otras referencias del análisis.

## Distribución nativa y procedencias

- E. L. Little Jr., USDA. [Atlas of United States Trees](https://research.fs.usda.gov/feis/treedistributionmaps).
  Mapas de dominio público, consultados a través de [USTreeAtlas, W. Petry](https://github.com/wpetry/USTreeAtlas).
  Se seleccionaron áreas nativas y se calcularon intersecciones.
- G. Caudullo, E. Welk y J. San-Miguel-Ayanz.
  [Chorological data for the main European woody species, versión 19](https://data.mendeley.com/datasets/hr5h2hcgg4/19).
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se cruzaron polígonos y puntos nativos con las
  ecorregiones. [Artículo metodológico](https://doi.org/10.1016/j.dib.2017.05.007).
- B. Liao, Q. Que, X. Xu, W. Zhou, K. Ouyang, P. Li, H. Li, C. Lai y X. Chen (2022).
  [Climate-Driven Adaptive Differentiation in Melia azedarach: Evidence from a Common Garden Experiment](https://doi.org/10.3390/genes13111924).
  *Genes*, 13, 1924, tabla 1. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se seleccionaron los
  códigos, localidades y coordenadas de 43 procedencias, se expresaron las
  coordenadas en grados decimales y se asignó una ecorregión a cada punto.
- [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/).
  Límites provinciales, dominio público. Se usaron para el contraste geográfico en China.

## Ejemplares de herbario consultados a través de GBIF

Los datos proceden de 90 conjuntos publicados en [GBIF](https://www.gbif.org/).
La búsqueda por API del 15 de diciembre de 2026 carece de DOI de descarga.
Se seleccionaron campos, se aplicaron filtros geográficos y se calcularon
indicadores de respaldo. Cada conjunto conserva su licencia.

| Condición de los registros | Conjuntos | Registros |
| --- | ---: | ---: |
| [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) · atribución y uso no comercial | 20 | 2.978 |
| [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · atribución | 54 | 2.694 |
| [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) · dedicación al dominio público | 16 | 688 |

El paquete de veredas `Arbolado_CABA_mundial_v3_datos.zip` contiene los registros.
En `testigos.csv`, el campo `dataset` permite identificar en `colecciones.csv`
el título, DOI, enlace y licencia de cada fuente. Los identificadores GBIF
vinculan los registros con `provincias.csv` y los ejemplos de `contraste.csv`.
Conservá las atribuciones y citá los DOI de los conjuntos reutilizados.
La licencia CC BY-NC de parte de los registros impide ofrecer el conjunto
completo bajo CC BY 4.0. Para un uso comercial de esos registros hace falta
otra autorización, salvo que sea aplicable una excepción legal.

En el mismo ZIP, `procedencias.csv` contiene la selección de Liao y colaboradores.
`candidatos.csv` y `anterior/especie_ecorregion.csv` incluyen datos de
EcoregionsTreeFinder. Las referencias botánicas se detallan en las fichas y
en las tablas de fuentes.

## Imágenes y tipografías del sitio

- Portada. tercerojista (2008), [Avenida del Libertador trees](https://commons.wikimedia.org/wiki/File:Avenida_del_Libertador_trees.jpg).
  [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Redimensionada,
  con recorte y sombreado de presentación.
- Relieve. P. E. Nabel y R. M. Becerra Serial (2008),
  [Boletín de la Sociedad Geológica Mexicana, 60, 173–185](https://doi.org/10.18268/BSGM2008v60n2a3).
  [Figura 6](https://boletinsgm.igeolcu.unam.mx/bsgm/images/epoca04/6002/a4f6.jpg), reproducida íntegra. [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).
  La licencia permite compartir la figura con atribución, con fines no
  comerciales y sin distribuir versiones modificadas.
- Delta del Paraná. D. Loponte y colaboradores (2025),
  [Frontiers in Environmental Archaeology, figura 20](https://www.frontiersin.org/journals/environmental-archaeology/articles/10.3389/fearc.2025.1535551/full#F20),
  con base en Medina y Codignotto (2013). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  Se convirtió la figura a WebP para la web.
- Newsreader y DM Sans. SIL Open Font License 1.1. Se conservan los avisos
  y textos en [newsreader-LICENSE.txt](newsreader-LICENSE.txt) y
  [dm-sans-LICENSE.txt](dm-sans-LICENSE.txt).
